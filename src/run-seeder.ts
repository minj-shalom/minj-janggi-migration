import "reflect-metadata";
import { EntityManager } from "@mikro-orm/core";
import { MikroORM } from "@mikro-orm/postgresql";
import MikroOrmConfig from "../mikro-orm.config.js";
import { LevelSeeder } from "./seeders/level.seeder.js";
import { SetupSeeder } from "./seeders/setup.seeder.js";
import { TimeControlSeeder } from "./seeders/time-control.seeder.js";

/**
 * 시더 목록 - 배열 순서가 곧 실행 순서입니다.
 * 시더를 추가할 때는 여기에 항목만 넣으면 `--only` 로 선택할 수 있습니다.
 */
const SEEDERS: {
  name: string;
  description: string;
  run: (em: EntityManager) => Promise<unknown>;
}[] = [
  {
    name: "level",
    description: "난이도 - 입문 · 초급 · 중급 · 상급 (없는 코드만)",
    run: (em) => new LevelSeeder(em).seedLevel(),
  },
  {
    name: "setup",
    description: "상차림 4종 - 마상상마 · 마상마상 · 상마마상 · 상마상마 (없는 코드만)",
    run: (em) => new SetupSeeder(em).seedSetup(),
  },
  {
    name: "time-control",
    description: "기본 시간 규칙 - 5분 + 초읽기 30초 3회 (없는 코드만)",
    run: (em) => new TimeControlSeeder(em).seedTimeControl(),
  },
];

const USAGE = `사용법:
  yarn migration:seeder:<local|dev|prod>                      전체 시더 실행 (기본)
  yarn migration:seeder:<local|dev|prod> --only=level         지정한 시더만 실행 (쉼표로 여러 개: --only=level,setup)
  yarn migration:seeder:<local|dev|prod> --list               시더 목록만 출력 (아무것도 실행하지 않음)
  SEED_ONLY=level yarn migration:seeder:prod                  환경 변수로도 지정 가능 (--only 가 우선)`;

/**
 * 실행할 시더 이름 목록 결정 (DB 에 접속하기 전에 먼저 검증 - 잘못된 값이면 아무것도 실행하지 않고 중단)
 * - 옵션이 없으면 전체, 있으면 SEEDERS 의 순서를 유지한 채 선택한 것만
 */
function resolveSelection(argv: string[]): string[] | "list" {
  if (argv.includes("--list")) return "list";

  const index = argv.findIndex((a) => a === "--only" || a.startsWith("--only="));
  const raw =
    index >= 0
      ? argv[index].includes("=")
        ? argv[index].slice("--only=".length)
        : (argv[index + 1] ?? "")
      : (process.env.SEED_ONLY ?? "");
  const requested = raw
    .split(",")
    .map((n) => n.trim())
    .filter(Boolean);

  // --only 가 있는데 값이 비어 있으면 "전체 실행"으로 오해하지 않도록 중단
  if (index >= 0 && requested.length === 0) {
    throw new Error(`--only 에 시더 이름을 지정해주세요.\n\n${USAGE}`);
  }
  if (requested.length === 0) return SEEDERS.map((s) => s.name);

  const known = new Set(SEEDERS.map((s) => s.name));
  const unknown = requested.filter((n) => !known.has(n));
  if (unknown.length > 0) {
    throw new Error(`알 수 없는 시더: ${unknown.join(", ")}\n사용할 수 있는 시더: ${[...known].join(", ")}\n\n${USAGE}`);
  }
  return SEEDERS.map((s) => s.name).filter((n) => requested.includes(n));
}

async function runSeeder() {
  let selected: string[] | "list";
  try {
    selected = resolveSelection(process.argv.slice(2));
  } catch (e) {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
    return;
  }

  if (selected === "list") {
    console.log("시더 목록 (실행 순서):");
    SEEDERS.forEach((s) => console.log(`  ${s.name.padEnd(16)} ${s.description}`));
    return;
  }

  const orm = await MikroORM.init(MikroOrmConfig);

  try {
    const skipped = SEEDERS.filter((s) => !selected.includes(s.name)).map((s) => s.name);
    console.log(`Seeder 실행 중... (대상: ${selected.join(", ")})`);
    if (skipped.length > 0) console.log(`실행하지 않는 시더: ${skipped.join(", ")}`);

    for (const seeder of SEEDERS) {
      if (!selected.includes(seeder.name)) continue;
      await seeder.run(orm.em.fork());
    }

    console.log("Seeder 완료");
  } catch (e) {
    console.error(e);
    process.exitCode = 1;
  } finally {
    await orm.close(true);
  }
}

runSeeder();
