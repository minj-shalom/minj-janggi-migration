import { EntityManager } from "@mikro-orm/core";
import { Level } from "../entities/level.entity.js";

const LEVELS = [
  { code: "BEGINNER", name: "입문", description: "이제 막 장기를 배우는 분", sort_order: 1 },
  { code: "NOVICE", name: "초급", description: "기본 규칙을 아는 분", sort_order: 2 },
  { code: "INTERMEDIATE", name: "중급", description: "수읽기를 즐기는 분", sort_order: 3 },
  { code: "ADVANCED", name: "상급", description: "도전적인 대국을 원하는 분", sort_order: 4 },
];

/**
 * 난이도 시딩 (같은 코드가 없을 때만)
 * - engine_options 는 엔진이 정해지면 채웁니다. (시더는 값을 덮어쓰지 않음)
 */
export class LevelSeeder {
  constructor(private readonly em: EntityManager) {}

  async seedLevel(): Promise<boolean> {
    for (const l of LEVELS) {
      if (!(await this.em.findOne(Level, { code: l.code, deleted_at: null }))) {
        this.em.create(Level, l);
        console.log(`난이도 생성: ${l.code}`);
      }
    }
    await this.em.flush();
    return true;
  }
}
