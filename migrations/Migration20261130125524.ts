import { Migration } from '@mikro-orm/migrations';

export class Migration20261130125524 extends Migration {

  override name = 'Migration20261130125524';

  override up(): void | Promise<void> {
    this.addSql(`alter table "game" drop constraint "game_result_reason_check";`);
    this.addSql(`alter table "game" add constraint "game_result_reason_check" check ("result_reason" in ('CHECKMATE', 'RESIGN', 'TIMEOUT', 'SCORE', 'PASS'));`);
  }

  override down(): void | Promise<void> {
    this.addSql(`alter table "game" drop constraint "game_result_reason_check";`);
    this.addSql(`alter table "game" add constraint "game_result_reason_check" check ("result_reason" in ('CHECKMATE', 'RESIGN', 'TIMEOUT', 'SCORE'));`);
  }

}
