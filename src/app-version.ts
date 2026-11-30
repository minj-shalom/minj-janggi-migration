/**
 * 마이그레이션을 실행하는 프로덕트 버전 (환경변수 APP_VERSION, 백엔드의 APP_VERSION 과 같은 값)
 * - local 은 비워두면 'dev' 로 기록합니다. (백엔드도 APP_VERSION 이 없으면 'dev')
 * - dev · prod 는 반드시 지정해야 하며, 없으면 마이그레이션을 실행하기 전에 중단합니다.
 */
export function resolveAppVersion(): string {
  const version = (process.env.APP_VERSION ?? "").trim();
  if (version) return version;
  if (process.env.NODE_ENV === "local") return "dev";
  throw new Error("APP_VERSION 이 필요합니다. 예: APP_VERSION=v1.2.0 yarn migration:up:prod");
}
