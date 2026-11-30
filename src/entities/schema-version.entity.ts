import { BigIntType } from "@mikro-orm/core";
import { Entity, PrimaryKey, Property } from "@mikro-orm/decorators/legacy";

/** DB 스키마 버전 이력 (마이그레이션 적용 후 기록, 가장 최근 행이 현재 버전) */
@Entity({ tableName: "schema_version" })
export class SchemaVersion {
  @PrimaryKey({ type: new BigIntType("string"), autoincrement: true })
  id!: string;

  @Property({ type: "string", columnType: "varchar(20)", nullable: false, comment: "스키마 버전" })
  version!: string;

  @Property({ type: "string", columnType: "varchar(255)", nullable: true, comment: "적용 시점의 마지막 마이그레이션 이름" })
  migration_name?: string;

  @Property({ type: "datetime", nullable: false, comment: "적용 일시" })
  applied_at!: Date;
}
