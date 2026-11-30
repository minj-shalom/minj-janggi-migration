import { Migration } from '@mikro-orm/migrations';

export class Migration20261130112822 extends Migration {

  override name = 'Migration20261130112822';

  override up(): void | Promise<void> {
    this.addSql(`create table "app_user" ("id" uuid not null default gen_random_uuid(), "type" text not null default 'GUEST', "email" varchar(255) null, "password" varchar(255) null, "nickname" varchar(50) not null, "guest_token_hash" varchar(255) null, "last_seen_at" timestamptz null, "last_login_at" timestamptz null, "status" text not null default 'ACTIVE', "created_by" uuid null, "updated_by" uuid null, "deleted_by" uuid null, "created_at" timestamptz not null, "updated_at" timestamptz not null, "deleted_at" timestamptz null, primary key ("id"));`);
    this.addSql(`comment on column "app_user"."type" is '사용자 유형';`);
    this.addSql(`comment on column "app_user"."email" is '이메일(회원 로그인 아이디, 소문자 정규화)';`);
    this.addSql(`comment on column "app_user"."password" is '비밀번호(해시, 회원만)';`);
    this.addSql(`comment on column "app_user"."nickname" is '닉네임';`);
    this.addSql(`comment on column "app_user"."guest_token_hash" is '게스트 기기 토큰 해시 (게스트 구분용)';`);
    this.addSql(`comment on column "app_user"."last_seen_at" is '마지막 활동 일시';`);
    this.addSql(`comment on column "app_user"."last_login_at" is '마지막 로그인 일시';`);
    this.addSql(`comment on column "app_user"."status" is '상태';`);
    this.addSql(`comment on column "app_user"."created_by" is '생성자';`);
    this.addSql(`comment on column "app_user"."updated_by" is '수정자';`);
    this.addSql(`comment on column "app_user"."deleted_by" is '삭제자';`);
    this.addSql(`comment on column "app_user"."created_at" is '생성 일시';`);
    this.addSql(`comment on column "app_user"."updated_at" is '수정 일시';`);
    this.addSql(`comment on column "app_user"."deleted_at" is '삭제 일시';`);
    this.addSql(`create unique index "app_user_guest_token_unique" on "app_user" ("guest_token_hash") where "deleted_at" is null and "guest_token_hash" is not null;`);
    this.addSql(`create unique index "app_user_email_unique" on "app_user" ("email") where "deleted_at" is null and "email" is not null;`);

    this.addSql(`create table "level" ("id" uuid not null default gen_random_uuid(), "code" varchar(30) not null, "name" varchar(30) not null, "description" varchar(200) null, "engine_options" jsonb not null default '{}', "sort_order" int not null default 0, "status" text not null default 'ACTIVE', "created_by" uuid null, "updated_by" uuid null, "deleted_by" uuid null, "created_at" timestamptz not null, "updated_at" timestamptz not null, "deleted_at" timestamptz null, primary key ("id"));`);
    this.addSql(`comment on column "level"."code" is '난이도 코드 (BEGINNER · NOVICE · INTERMEDIATE · ADVANCED)';`);
    this.addSql(`comment on column "level"."name" is '표시 이름';`);
    this.addSql(`comment on column "level"."description" is '설명';`);
    this.addSql(`comment on column "level"."engine_options" is '엔진 설정 (탐색 깊이 등, 엔진이 정한 값)';`);
    this.addSql(`comment on column "level"."sort_order" is '정렬 순서';`);
    this.addSql(`comment on column "level"."status" is '상태';`);
    this.addSql(`comment on column "level"."created_by" is '생성자';`);
    this.addSql(`comment on column "level"."updated_by" is '수정자';`);
    this.addSql(`comment on column "level"."deleted_by" is '삭제자';`);
    this.addSql(`comment on column "level"."created_at" is '생성 일시';`);
    this.addSql(`comment on column "level"."updated_at" is '수정 일시';`);
    this.addSql(`comment on column "level"."deleted_at" is '삭제 일시';`);
    this.addSql(`create unique index "level_code_unique" on "level" ("code") where deleted_at is null;`);

    this.addSql(`create table "schema_version" ("id" bigserial primary key, "version" varchar(20) not null, "migration_name" varchar(255) null, "applied_at" timestamptz not null);`);
    this.addSql(`comment on column "schema_version"."version" is '스키마 버전';`);
    this.addSql(`comment on column "schema_version"."migration_name" is '적용 시점의 마지막 마이그레이션 이름';`);
    this.addSql(`comment on column "schema_version"."applied_at" is '적용 일시';`);

    this.addSql(`create table "setup" ("id" uuid not null default gen_random_uuid(), "code" varchar(10) not null, "name" varchar(30) not null, "pattern" jsonb not null, "sort_order" int not null default 0, "status" text not null default 'ACTIVE', "created_by" uuid null, "updated_by" uuid null, "deleted_by" uuid null, "created_at" timestamptz not null, "updated_at" timestamptz not null, "deleted_at" timestamptz null, primary key ("id"));`);
    this.addSql(`comment on column "setup"."code" is '상차림 코드 (M = 마, S = 상. 예: MSSM)';`);
    this.addSql(`comment on column "setup"."name" is '표시 이름';`);
    this.addSql(`comment on column "setup"."pattern" is '1 · 2 · 6 · 7번 줄에 놓이는 기물 (자기 기준 왼쪽부터, 예: ["HORSE", "ELEPHANT", "ELEPHANT", "HORSE"])';`);
    this.addSql(`comment on column "setup"."sort_order" is '정렬 순서';`);
    this.addSql(`comment on column "setup"."status" is '상태';`);
    this.addSql(`comment on column "setup"."created_by" is '생성자';`);
    this.addSql(`comment on column "setup"."updated_by" is '수정자';`);
    this.addSql(`comment on column "setup"."deleted_by" is '삭제자';`);
    this.addSql(`comment on column "setup"."created_at" is '생성 일시';`);
    this.addSql(`comment on column "setup"."updated_at" is '수정 일시';`);
    this.addSql(`comment on column "setup"."deleted_at" is '삭제 일시';`);
    this.addSql(`create unique index "setup_code_unique" on "setup" ("code") where deleted_at is null;`);

    this.addSql(`create table "time_control" ("id" uuid not null default gen_random_uuid(), "code" varchar(50) not null, "name" varchar(100) not null, "main_seconds" int not null, "byoyomi_seconds" int not null, "byoyomi_periods" int not null, "is_default" boolean not null default false, "status" text not null default 'ACTIVE', "created_by" uuid null, "updated_by" uuid null, "deleted_by" uuid null, "created_at" timestamptz not null, "updated_at" timestamptz not null, "deleted_at" timestamptz null, primary key ("id"));`);
    this.addSql(`comment on column "time_control"."code" is '시간 규칙 코드';`);
    this.addSql(`comment on column "time_control"."name" is '표시 이름';`);
    this.addSql(`comment on column "time_control"."main_seconds" is '한 쪽당 본시간(초)';`);
    this.addSql(`comment on column "time_control"."byoyomi_seconds" is '초읽기 한 번당 시간(초)';`);
    this.addSql(`comment on column "time_control"."byoyomi_periods" is '초읽기 횟수 (모두 쓰면 시간패)';`);
    this.addSql(`comment on column "time_control"."is_default" is '새 대국의 기본 시간 규칙 여부 (하나만 지정 가능)';`);
    this.addSql(`comment on column "time_control"."status" is '상태';`);
    this.addSql(`comment on column "time_control"."created_by" is '생성자';`);
    this.addSql(`comment on column "time_control"."updated_by" is '수정자';`);
    this.addSql(`comment on column "time_control"."deleted_by" is '삭제자';`);
    this.addSql(`comment on column "time_control"."created_at" is '생성 일시';`);
    this.addSql(`comment on column "time_control"."updated_at" is '수정 일시';`);
    this.addSql(`comment on column "time_control"."deleted_at" is '삭제 일시';`);
    this.addSql(`create unique index "time_control_default_unique" on "time_control" ("is_default") where is_default = true and "deleted_at" is null;`);
    this.addSql(`create unique index "time_control_code_unique" on "time_control" ("code") where deleted_at is null;`);

    this.addSql(`create table "game" ("id" uuid not null default gen_random_uuid(), "level_id" uuid not null, "time_control_id" uuid not null, "main_seconds" int not null, "byoyomi_seconds" int not null, "byoyomi_periods" int not null, "status" text not null default 'PLAYING', "turn" text not null default 'CHO', "initial_board" jsonb not null, "board" jsonb not null, "winner" text null, "result_reason" text null, "started_at" timestamptz not null, "finished_at" timestamptz null, "created_by" uuid null, "updated_by" uuid null, "deleted_by" uuid null, "created_at" timestamptz not null, "updated_at" timestamptz not null, "deleted_at" timestamptz null, primary key ("id"));`);
    this.addSql(`comment on column "game"."level_id" is '난이도';`);
    this.addSql(`comment on column "game"."time_control_id" is '시간 규칙';`);
    this.addSql(`comment on column "game"."main_seconds" is '한 쪽당 본시간(초) - 대국 시작 시점 값';`);
    this.addSql(`comment on column "game"."byoyomi_seconds" is '초읽기 한 번당 시간(초) - 대국 시작 시점 값';`);
    this.addSql(`comment on column "game"."byoyomi_periods" is '초읽기 횟수 - 대국 시작 시점 값';`);
    this.addSql(`comment on column "game"."status" is '대국 상태';`);
    this.addSql(`comment on column "game"."turn" is '지금 둘 차례';`);
    this.addSql(`comment on column "game"."initial_board" is '첫 수를 두기 전의 보드 (복기용)';`);
    this.addSql(`comment on column "game"."board" is '현재 보드 (이어두기용)';`);
    this.addSql(`comment on column "game"."winner" is '승리한 진영 (무승부 · 진행 중이면 비어 있음)';`);
    this.addSql(`comment on column "game"."result_reason" is '종료 사유';`);
    this.addSql(`comment on column "game"."started_at" is '시작 일시';`);
    this.addSql(`comment on column "game"."finished_at" is '종료 일시';`);
    this.addSql(`comment on column "game"."created_by" is '생성자';`);
    this.addSql(`comment on column "game"."updated_by" is '수정자';`);
    this.addSql(`comment on column "game"."deleted_by" is '삭제자';`);
    this.addSql(`comment on column "game"."created_at" is '생성 일시';`);
    this.addSql(`comment on column "game"."updated_at" is '수정 일시';`);
    this.addSql(`comment on column "game"."deleted_at" is '삭제 일시';`);
    this.addSql(`create index "game_status_updated_idx" on "game" ("status", "updated_at");`);

    this.addSql(`create table "game_player" ("id" uuid not null default gen_random_uuid(), "game_id" uuid not null, "side" text not null, "type" text not null, "user_id" uuid null, "name" varchar(50) not null, "setup_id" uuid not null, "main_ms" int not null, "period_ms" int not null, "periods_left" int not null, "created_by" uuid null, "updated_by" uuid null, "deleted_by" uuid null, "created_at" timestamptz not null, "updated_at" timestamptz not null, "deleted_at" timestamptz null, primary key ("id"));`);
    this.addSql(`comment on column "game_player"."game_id" is '대국 고유 식별자';`);
    this.addSql(`comment on column "game_player"."side" is '진영';`);
    this.addSql(`comment on column "game_player"."type" is '대국자 유형';`);
    this.addSql(`comment on column "game_player"."user_id" is '사용자 (사람 대국자만)';`);
    this.addSql(`comment on column "game_player"."name" is '표시 이름 (대국 당시 기준)';`);
    this.addSql(`comment on column "game_player"."setup_id" is '상차림';`);
    this.addSql(`comment on column "game_player"."main_ms" is '남은 본시간(ms)';`);
    this.addSql(`comment on column "game_player"."period_ms" is '지금 초읽기 한 번에서 남은 시간(ms)';`);
    this.addSql(`comment on column "game_player"."periods_left" is '남은 초읽기 횟수';`);
    this.addSql(`comment on column "game_player"."created_by" is '생성자';`);
    this.addSql(`comment on column "game_player"."updated_by" is '수정자';`);
    this.addSql(`comment on column "game_player"."deleted_by" is '삭제자';`);
    this.addSql(`comment on column "game_player"."created_at" is '생성 일시';`);
    this.addSql(`comment on column "game_player"."updated_at" is '수정 일시';`);
    this.addSql(`comment on column "game_player"."deleted_at" is '삭제 일시';`);
    this.addSql(`create index "game_player_user_idx" on "game_player" ("user_id", "game_id");`);
    this.addSql(`create unique index "game_player_game_side_unique" on "game_player" ("game_id", "side") where deleted_at is null;`);

    this.addSql(`create table "game_move" ("id" bigserial primary key, "game_id" uuid not null, "move_no" int not null, "side" text not null, "piece" text not null, "from_file" smallint not null, "from_rank" smallint not null, "to_file" smallint not null, "to_rank" smallint not null, "captured_piece" text null, "spent_ms" int null, "deleted_by" uuid null, "created_at" timestamptz not null, "deleted_at" timestamptz null);`);
    this.addSql(`comment on column "game_move"."game_id" is '대국 고유 식별자';`);
    this.addSql(`comment on column "game_move"."move_no" is '수 번호 (1부터)';`);
    this.addSql(`comment on column "game_move"."side" is '둔 진영';`);
    this.addSql(`comment on column "game_move"."piece" is '움직인 기물';`);
    this.addSql(`comment on column "game_move"."from_file" is '출발 줄 (0~8, 왼쪽→오른쪽)';`);
    this.addSql(`comment on column "game_move"."from_rank" is '출발 행 (0~9, 위→아래. 0 은 한의 뒷줄)';`);
    this.addSql(`comment on column "game_move"."to_file" is '도착 줄 (0~8)';`);
    this.addSql(`comment on column "game_move"."to_rank" is '도착 행 (0~9)';`);
    this.addSql(`comment on column "game_move"."captured_piece" is '잡은 기물 (상대 진영의 기물)';`);
    this.addSql(`comment on column "game_move"."spent_ms" is '이 수를 두는 데 걸린 시간(ms)';`);
    this.addSql(`comment on column "game_move"."deleted_by" is '삭제자';`);
    this.addSql(`comment on column "game_move"."created_at" is '생성 일시';`);
    this.addSql(`comment on column "game_move"."deleted_at" is '삭제 일시';`);
    this.addSql(`create index "game_move_game_idx" on "game_move" ("game_id", "move_no");`);
    this.addSql(`create unique index "game_move_game_no_unique" on "game_move" ("game_id", "move_no") where deleted_at is null;`);

    this.addSql(`create table "user_setting" ("id" uuid not null default gen_random_uuid(), "user_id" uuid not null, "sound" boolean not null default true, "piece_style" text not null default 'HANJA', "board_theme" text not null default 'WOOD', "move_hints" boolean not null default true, "created_by" uuid null, "updated_by" uuid null, "deleted_by" uuid null, "created_at" timestamptz not null, "updated_at" timestamptz not null, "deleted_at" timestamptz null, primary key ("id"));`);
    this.addSql(`comment on column "user_setting"."user_id" is '사용자 고유 식별자';`);
    this.addSql(`comment on column "user_setting"."sound" is '소리';`);
    this.addSql(`comment on column "user_setting"."piece_style" is '기물 표기';`);
    this.addSql(`comment on column "user_setting"."board_theme" is '보드 테마';`);
    this.addSql(`comment on column "user_setting"."move_hints" is '이동 힌트';`);
    this.addSql(`comment on column "user_setting"."created_by" is '생성자';`);
    this.addSql(`comment on column "user_setting"."updated_by" is '수정자';`);
    this.addSql(`comment on column "user_setting"."deleted_by" is '삭제자';`);
    this.addSql(`comment on column "user_setting"."created_at" is '생성 일시';`);
    this.addSql(`comment on column "user_setting"."updated_at" is '수정 일시';`);
    this.addSql(`comment on column "user_setting"."deleted_at" is '삭제 일시';`);
    this.addSql(`create unique index "user_setting_user_unique" on "user_setting" ("user_id") where deleted_at is null;`);

    this.addSql(`alter table "app_user" add constraint "app_user_type_check" check ("type" in ('GUEST', 'MEMBER'));`);
    this.addSql(`alter table "app_user" add constraint "app_user_status_check" check ("status" in ('ACTIVE', 'INACTIVE'));`);

    this.addSql(`alter table "level" add constraint "level_status_check" check ("status" in ('ACTIVE', 'INACTIVE'));`);

    this.addSql(`alter table "setup" add constraint "setup_status_check" check ("status" in ('ACTIVE', 'INACTIVE'));`);

    this.addSql(`alter table "time_control" add constraint "time_control_status_check" check ("status" in ('ACTIVE', 'INACTIVE'));`);

    this.addSql(`alter table "game" add constraint "game_level_id_foreign" foreign key ("level_id") references "level" ("id") on delete restrict;`);
    this.addSql(`alter table "game" add constraint "game_time_control_id_foreign" foreign key ("time_control_id") references "time_control" ("id") on delete restrict;`);
    this.addSql(`alter table "game" add constraint "game_status_check" check ("status" in ('PLAYING', 'FINISHED'));`);
    this.addSql(`alter table "game" add constraint "game_turn_check" check ("turn" in ('CHO', 'HAN'));`);
    this.addSql(`alter table "game" add constraint "game_winner_check" check ("winner" in ('CHO', 'HAN'));`);
    this.addSql(`alter table "game" add constraint "game_result_reason_check" check ("result_reason" in ('CHECKMATE', 'RESIGN', 'TIMEOUT', 'DRAW'));`);

    this.addSql(`alter table "game_player" add constraint "game_player_game_id_foreign" foreign key ("game_id") references "game" ("id") on delete restrict;`);
    this.addSql(`alter table "game_player" add constraint "game_player_user_id_foreign" foreign key ("user_id") references "app_user" ("id") on delete restrict;`);
    this.addSql(`alter table "game_player" add constraint "game_player_setup_id_foreign" foreign key ("setup_id") references "setup" ("id") on delete restrict;`);
    this.addSql(`alter table "game_player" add constraint "game_player_side_check" check ("side" in ('CHO', 'HAN'));`);
    this.addSql(`alter table "game_player" add constraint "game_player_type_check" check ("type" in ('HUMAN', 'ENGINE'));`);

    this.addSql(`alter table "game_move" add constraint "game_move_game_id_foreign" foreign key ("game_id") references "game" ("id") on delete restrict;`);
    this.addSql(`alter table "game_move" add constraint "game_move_side_check" check ("side" in ('CHO', 'HAN'));`);
    this.addSql(`alter table "game_move" add constraint "game_move_piece_check" check ("piece" in ('GENERAL', 'CHARIOT', 'CANNON', 'HORSE', 'ELEPHANT', 'GUARD', 'SOLDIER'));`);
    this.addSql(`alter table "game_move" add constraint "game_move_captured_piece_check" check ("captured_piece" in ('GENERAL', 'CHARIOT', 'CANNON', 'HORSE', 'ELEPHANT', 'GUARD', 'SOLDIER'));`);

    this.addSql(`alter table "user_setting" add constraint "user_setting_user_id_foreign" foreign key ("user_id") references "app_user" ("id") on delete restrict;`);
    this.addSql(`alter table "user_setting" add constraint "user_setting_piece_style_check" check ("piece_style" in ('HANJA', 'HANGUL'));`);
    this.addSql(`alter table "user_setting" add constraint "user_setting_board_theme_check" check ("board_theme" in ('WOOD', 'PAPER'));`);
  }

  override down(): void | Promise<void> {
    this.addSql(`alter table "game_player" drop constraint "game_player_user_id_foreign";`);
    this.addSql(`alter table "user_setting" drop constraint "user_setting_user_id_foreign";`);
    this.addSql(`alter table "game" drop constraint "game_level_id_foreign";`);
    this.addSql(`alter table "game_player" drop constraint "game_player_setup_id_foreign";`);
    this.addSql(`alter table "game" drop constraint "game_time_control_id_foreign";`);
    this.addSql(`alter table "game_player" drop constraint "game_player_game_id_foreign";`);
    this.addSql(`alter table "game_move" drop constraint "game_move_game_id_foreign";`);

    this.addSql(`drop table if exists "app_user" cascade;`);
    this.addSql(`drop table if exists "level" cascade;`);
    this.addSql(`drop table if exists "schema_version" cascade;`);
    this.addSql(`drop table if exists "setup" cascade;`);
    this.addSql(`drop table if exists "time_control" cascade;`);
    this.addSql(`drop table if exists "game" cascade;`);
    this.addSql(`drop table if exists "game_player" cascade;`);
    this.addSql(`drop table if exists "game_move" cascade;`);
    this.addSql(`drop table if exists "user_setting" cascade;`);
  }

}
