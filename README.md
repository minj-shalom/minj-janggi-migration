# Minj Janggi Migration

이 레포지토리는 Minj Janggi 데이터베이스(`minj-janggi-backend`의 DB)에 대한 스키마, 마이그레이션, 초기 데이터 시딩을 관리하는 프로젝트입니다.

---

## 기술 스택

- TypeScript, Yarn (ESM)
- MikroORM 7 (`@mikro-orm/postgresql`, `@mikro-orm/migrations`, `@mikro-orm/decorators`)
- PostgreSQL 13 이상 (`gen_random_uuid()` 사용)
- Node.js 22.17 이상 (CLI 의 TypeScript 로더로 `tsx` 사용)

## 프로젝트 구조

- `src/entities` : 엔티티 클래스 정의 폴더. `*.entity.ts` 파일은 자동으로 찾아 등록됩니다.
- `src/status` : 엔티티에서 사용하는 ENUM 정의 폴더 (값은 대문자 스네이크 케이스).
- `src/seeders` : 시더 클래스 폴더.
- `migrations` : 생성된 마이그레이션 파일 및 스냅샷 저장 폴더.
- `mikro-orm.config.ts` : MikroORM 설정 파일 (환경별 `.env.<환경>` 을 읽음).

## 환경 설정

`.env.template` 을 참고해 `.env.local`, `.env.dev`, `.env.prod` 를 만듭니다.

## 사용법

```bash
yarn migration:create:<local|dev|prod>   # 엔티티 변경사항으로 마이그레이션 생성
yarn migration:up:<local|dev|prod>       # 마이그레이션 적용
yarn migration:down:<local|dev|prod>     # 마지막 마이그레이션 되돌리기
yarn typecheck                           # 타입 검사
```

## 엔티티 작성 시 주의 (MikroORM 7)

- 데코레이터는 `@mikro-orm/decorators/legacy` 에서 가져옵니다.
- v7 기본 설정은 TypeScript 타입으로 컬럼 타입을 추론하지 않으므로, 속성마다 `type` 을 명시해야 합니다.

  ```ts
  @Property({ type: "string", columnType: "varchar(50)", comment: "이름" })
  name!: string;
  ```

- 엔티티가 하나도 없으면 `migration:*` 명령은 `No entities were discovered` 로 중단됩니다. (경로를 잘못 적어 테이블이 전부 삭제되는 마이그레이션이 만들어지는 것을 막기 위함)
