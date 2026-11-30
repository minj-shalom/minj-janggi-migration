import { resolveAppVersion } from "./app-version.js";

/** migration:up 을 실행하기 전에 APP_VERSION 이 있는지 확인 (마이그레이션만 적용되고 버전 기록이 빠지는 일을 막음) */
try {
  console.log(`APP_VERSION: ${resolveAppVersion()}`);
} catch (e) {
  console.error((e as Error).message);
  process.exit(1);
}
