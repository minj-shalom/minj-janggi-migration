# Minj Janggi Migration

이 레포지토리는 Minj Janggi 데이터베이스(`minj-janggi-backend`의 DB)에 대한 스키마, 마이그레이션, 초기 데이터 시딩을 관리하는 프로젝트입니다. 브랜치는 `master` 하나만 사용합니다.

---

## 기술 스택

- TypeScript, Yarn (ESM)
- MikroORM 7 (`@mikro-orm/postgresql`, `@mikro-orm/migrations`, `@mikro-orm/decorators`)
- PostgreSQL 13 이상 (`gen_random_uuid()` 사용)
- Node.js 22.17 이상 (스크립트와 CLI 는 `tsx` 로 TypeScript 를 바로 실행)

## 프로젝트 구조

- `src/entities` : 엔티티 클래스 정의 폴더. `*.entity.ts` 파일은 자동으로 찾아 등록됩니다.
- `src/status` : 엔티티에서 사용하는 ENUM 정의 폴더 (값은 대문자 스네이크 케이스).
- `src/seeders` : 시더 클래스 폴더.
- `src/run-seeder.ts` : 시더 실행 진입점 (`SEEDERS` 배열 순서가 곧 실행 순서).
- `src/app-version.ts` · `require-app-version.ts` · `stamp-schema-version.ts` : 마이그레이션 적용 시 프로덕트 버전(`APP_VERSION`)을 `schema_version` 에 기록.
- `migrations` : 생성된 마이그레이션 파일 및 스냅샷 저장 폴더.
- `mikro-orm.config.ts` : MikroORM 설정 파일 (환경별 `.env.<환경>` 을 읽음).

## 테이블 목록

| 영역 | 테이블 |
|---|---|
| 기준 데이터 | `level` (난이도), `setup` (상차림), `time_control` (시간 규칙) |
| 사용자 | `app_user` (비로그인 게스트와 로그인 회원), `user_setting` (화면 설정) |
| 대국 | `game` (대국), `game_player` (진영별 대국자와 시계), `game_move` (수순, 한 수가 한 행) |
| 버전 | `schema_version` |

- **게스트와 회원**: `app_user.type` 이 `GUEST` 이면 기기 토큰(`guest_token_hash`)으로 구분하는 비로그인 사용자이고, 로그인하면 같은 행을 `MEMBER` 로 전환합니다.
- **대국자**: 대국 1판은 `game_player` 2행(초 · 한)입니다. 사람이면 `user_id` 가 있고, 엔진이면 비어 있습니다.
- **결과**: 무승부는 없습니다. `game.result_reason` 은 `CHECKMATE`(외통) · `RESIGN`(기권) · `TIMEOUT`(시간패) · `SCORE`(점수로 승부: 어느 한 쪽 10점 이하 · 200수 도달) · `PASS`(점수가 뒤진 채 한수쉼)이고, 끝난 대국에는 항상 `winner` 가 있습니다. 점수는 남은 기물 점수 합이며 처음 초 72 · 한 73.5(덤 1.5)입니다.
- **시간 규칙**: 본시간을 다 쓰면 초읽기 시간이 정해진 횟수만큼 주어집니다. `game` 에는 시작 시점의 값을 복사해 두어 나중에 `time_control` 을 바꿔도 지난 대국이 변하지 않습니다.
- **보드**: `game.initial_board` (복기용) 와 `game.board` (이어두기용) 는 JSON 입니다. 기물 좌표는 `file` 0~8 (왼쪽→오른쪽), `rank` 0~9 (위→아래, 0 은 한의 뒷줄) 입니다.

## 공통 컬럼 · 소프트 딜리트

모든 테이블은 행을 지우지 않고 `deleted_at` 에 삭제 시각을 기록하는 **소프트 딜리트**입니다. 코드와 시더에서 `DELETE` · `em.remove` 를 쓰지 않으며, 조회할 때는 항상 `deleted_at is null` 조건을 붙입니다. 유니크 인덱스도 삭제되지 않은 행끼리만 적용되고, FK 는 `on delete restrict` 라서 참조 중인 행을 실수로 물리 삭제할 수 없습니다.

| 컬럼 | 의미 |
|---|---|
| `created_at` · `updated_at` · `deleted_at` | 생성 · 수정 · 삭제 일시 |
| `created_by` · `updated_by` · `deleted_by` | 생성 · 수정 · 삭제한 사용자 (`app_user.id`, FK 아님). 시스템이 한 일(시더 · 엔진)은 비어 있음 |
| `status` | 상태. 사용 여부는 `ACTIVE` · `INACTIVE` (`BasicStatusEnum`), 테이블마다 따로 정한 상태(`game` 의 `PLAYING` · `FINISHED`)는 그 값 |

테이블 성격에 따라 일부 컬럼은 두지 않았습니다.

| 유형 | 테이블 | 있는 컬럼 |
|---|---|---|
| 일반 | `level`, `setup`, `time_control`, `app_user` | 공통 컬럼 전체 + `status` (사용 · 중지) |
| 상태가 대국 진행인 테이블 | `game` | 공통 컬럼 전체 (`status` 는 대국 상태) |
| 상태가 필요 없는 하위 테이블 | `user_setting`, `game_player` | 공통 컬럼 전체 (`status` 없음) |
| 로그 (수정 없음) | `game_move` | 생성 일시, 삭제 일시 · 삭제자. 무르기는 삭제 일시를 기록하는 방식이며, 같은 수 번호를 다시 둘 수 있음 |
| 마이그레이션 기록 | `schema_version` | 없음 (마이그레이션 스크립트가 SQL 로 직접 기록) |

## 시딩

`yarn migration:seeder:<env>` 로 전체를 실행하고, 이미 있는 데이터는 덮어쓰지 않습니다.

| 시더 | 내용 |
|---|---|
| `level` | 난이도 4종 (입문 · 초급 · 중급 · 상급)과 난이도별 엔진 설정(`engine_options`, 탐색 깊이 · 시간 · 실수 확률 등). 이미 있는 난이도는 `engine_options` 가 비어 있을 때만 채우고, 바꿔 둔 값은 덮어쓰지 않음 |
| `setup` | 상차림 4종 (마상상마 · 마상마상 · 상마마상 · 상마상마) |
| `time-control` | 기본 시간 규칙: 5분 + 초읽기 30초 3회 |

```bash
yarn migration:seeder:local --list              # 시더 목록만 출력
yarn migration:seeder:local --only=setup        # 지정한 시더만 실행 (쉼표로 여러 개)
```

## 환경 설정

`.env.template` 을 참고해 `.env.local`, `.env.dev`, `.env.prod` 를 만듭니다.

## 사용법

```bash
yarn migration:create:<local|dev|prod>                 # 엔티티 변경사항으로 마이그레이션 생성
APP_VERSION=v1.0.0 yarn migration:up:<dev|prod>        # 마이그레이션 적용 + schema_version 기록 (local 은 APP_VERSION 생략 가능)
yarn migration:down:<local|dev|prod>                   # 마지막 마이그레이션 되돌리기
yarn migration:seeder:<local|dev|prod>                 # 시더 실행
yarn typecheck                                         # 타입 검사
```

## 엔티티 작성 시 주의 (MikroORM 7)

- 데코레이터는 `@mikro-orm/decorators/legacy` 에서 가져옵니다.
- v7 기본 설정은 TypeScript 타입으로 컬럼 타입을 추론하지 않으므로, 속성마다 `type` 을 명시해야 합니다.

  ```ts
  @Property({ type: "string", columnType: "varchar(50)", comment: "이름" })
  name!: string;
  ```

- 상대 경로 import 는 `.js` 확장자로 끝냅니다 (ESM). 예: `import { Level } from "./level.entity.js"`
- `created_at` · `updated_at` · `started_at` 같은 일시 컬럼은 DB 기본값이 없고 엔티티가 채웁니다. SQL 로 직접 넣을 때는 값을 함께 넣어야 합니다.
