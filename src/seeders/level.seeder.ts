import { EntityManager } from "@mikro-orm/core";
import { Level } from "../entities/level.entity.js";

/**
 * 엔진 설정 (minj-janggi-backend 의 SearchOptions)
 * - maxDepth: 최대 탐색 깊이(수) / timeMs: 생각하는 시간 상한(ms) / ttBits: 전치표 크기(2^n 칸, 0 이면 안 씀)
 * - quiescence · nullMove · lateMoveReduction · futility: 탐색 기능 켜기/끄기
 * - noise: 루트 점수에 더하는 무작위 폭(cp) / blunderRate: 아무 수나 두는 확률 - 실수를 흉내내는 난이도용
 */
const ENGINE_OPTIONS: Record<string, object> = {
  // 입문: 1수 앞만 보고 자주 아무 수나 둠
  BEGINNER: { maxDepth: 1, timeMs: 500, ttBits: 0, quiescence: false, nullMove: false, lateMoveReduction: false, futility: false, noise: 220, blunderRate: 0.35 },
  // 초급: 2수 앞, 가끔 실수
  NOVICE: { maxDepth: 2, timeMs: 1000, ttBits: 0, quiescence: false, nullMove: false, lateMoveReduction: false, futility: false, noise: 90, blunderRate: 0.12 },
  // 중급: 4수 앞 + 정지 탐색 + 가지치기, 실수 없음
  INTERMEDIATE: { maxDepth: 4, timeMs: 2500, ttBits: 18, quiescence: true, nullMove: true, lateMoveReduction: true, futility: true, noise: 0, blunderRate: 0 },
  // 상급: 시간이 허락하는 한 깊게(최대 40수), 풀 기능 탐색
  ADVANCED: { maxDepth: 40, timeMs: 10000, ttBits: 22, quiescence: true, nullMove: true, lateMoveReduction: true, futility: true, noise: 0, blunderRate: 0 },
  // 최상: 설정을 일부러 비워 둠 → 백엔드 코드(DEFAULT_LEVEL_OPTIONS.master)의 값을 씀 (튜닝은 코드에서)
  MASTER: {},
};

const LEVELS = [
  { code: "BEGINNER", name: "입문", description: "이제 막 장기를 배우는 분", sort_order: 1 },
  { code: "NOVICE", name: "초급", description: "기본 규칙을 아는 분", sort_order: 2 },
  { code: "INTERMEDIATE", name: "중급", description: "수읽기를 즐기는 분", sort_order: 3 },
  { code: "ADVANCED", name: "상급", description: "도전적인 대국을 원하는 분", sort_order: 4 },
  { code: "MASTER", name: "최상", description: "상급도 쉬운 분", sort_order: 5 },
];

/**
 * 난이도 시딩 (같은 코드가 없을 때만 만듦)
 * - engine_options 는 비어 있을 때({})만 기본값으로 채웁니다. 이미 바꿔 둔 값은 덮어쓰지 않음.
 */
export class LevelSeeder {
  constructor(private readonly em: EntityManager) {}

  async seedLevel(): Promise<boolean> {
    for (const l of LEVELS) {
      const existing = await this.em.findOne(Level, { code: l.code, deleted_at: null });
      if (!existing) {
        this.em.create(Level, { ...l, engine_options: ENGINE_OPTIONS[l.code] });
        console.log(`난이도 생성: ${l.code}`);
      } else if (Object.keys(existing.engine_options ?? {}).length === 0) {
        existing.engine_options = ENGINE_OPTIONS[l.code];
        console.log(`난이도 엔진 설정 채움: ${l.code}`);
      }
    }
    await this.em.flush();
    return true;
  }
}
