import { Migration } from '@mikro-orm/migrations';

export class Migration20261130121606 extends Migration {

  override name = 'Migration20261130121606';

  override up(): void | Promise<void> {
    this.addSql(`alter table "game" drop constraint "game_result_reason_check";`);
    this.addSql(`comment on column "game"."winner" is '승리한 진영 (진행 중이면 비어 있음)';`);
    this.addSql(`alter table "game" add constraint "game_result_reason_check" check ("result_reason" in ('CHECKMATE', 'RESIGN', 'TIMEOUT', 'SCORE'));`);
  }

  override down(): void | Promise<void> {
    this.addSql(`alter table "game" drop constraint "game_result_reason_check";`);
    this.addSql(`comment on column "game"."winner" is '승리한 진영 (무승부 · 진행 중이면 비어 있음)';`);
    this.addSql(`alter table "game" add constraint "game_result_reason_check" check ("result_reason" in ('CHECKMATE', 'RESIGN', 'TIMEOUT', 'DRAW'));`);
  }

}
