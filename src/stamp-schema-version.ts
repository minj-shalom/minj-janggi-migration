import "reflect-metadata";
import { MikroORM } from "@mikro-orm/postgresql";
import MikroOrmConfig from "../mikro-orm.config.js";
import { resolveAppVersion } from "./app-version.js";

/**
 * 현재 프로덕트 버전(APP_VERSION)을 schema_version 테이블에 기록합니다.
 * - 같은 버전 · 같은 마이그레이션이면 다시 기록하지 않습니다.
 * - 마이그레이션이 없는 릴리스도 배포마다 실행해서 "이번 릴리스의 마이그레이션 단계를 실행했다"는 기록을 남깁니다.
 */
async function main() {
  const version = resolveAppVersion();
  const orm = await MikroORM.init(MikroOrmConfig);
  try {
    const conn = orm.em.getConnection();
    const [latest] = await conn.execute(`select version, migration_name from schema_version order by id desc limit 1`);
    const [migration] = await conn.execute(`select name from mikro_orm_migrations order by id desc limit 1`);
    const migrationName: string | null = migration?.name ?? null;
    if (latest?.version === version && (latest.migration_name ?? null) === migrationName) {
      console.log(`DB 버전 ${version}: 이미 기록되어 있습니다.`);
      return;
    }
    await conn.execute(`insert into schema_version (version, migration_name, applied_at) values (?, ?, now())`, [version, migrationName]);
    console.log(`DB 버전 ${version} 을 기록했습니다. (마지막 마이그레이션: ${migrationName ?? "없음"})`);
  } finally {
    await orm.close(true);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
