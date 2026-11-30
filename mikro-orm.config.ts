import { defineConfig } from "@mikro-orm/postgresql";
import * as dotenv from "dotenv";

dotenv.config({ path: `.env.${process.env.NODE_ENV || "local"}` });

const MikroOrmConfig = defineConfig({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  dbName: process.env.DB_NAME,
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  // src/entities 아래의 *.entity.ts 를 자동으로 찾아 등록합니다.
  entities: ["./src/entities/**/*.entity.ts"],
  migrations: {
    path: "./migrations",
    // 환경(DB 이름)과 무관하게 하나의 스냅샷 파일을 사용
    snapshotName: ".snapshot-minj-janggi-db",
  },
});

export default MikroOrmConfig;
