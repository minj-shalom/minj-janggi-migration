import { EntityManager } from "@mikro-orm/core";
import { Setup } from "../entities/setup.entity.js";
import { PieceKindEnum } from "../status/PieceKindEnum.js";

const { HORSE, ELEPHANT } = PieceKindEnum;

/** 상차림 4종 - pattern 은 자기 기준 왼쪽부터 1 · 2 · 6 · 7번 줄에 놓이는 기물 */
const SETUPS = [
  { code: "MSSM", name: "마상상마", pattern: [HORSE, ELEPHANT, ELEPHANT, HORSE], sort_order: 1 },
  { code: "MSMS", name: "마상마상", pattern: [HORSE, ELEPHANT, HORSE, ELEPHANT], sort_order: 2 },
  { code: "SMMS", name: "상마마상", pattern: [ELEPHANT, HORSE, HORSE, ELEPHANT], sort_order: 3 },
  { code: "SMSM", name: "상마상마", pattern: [ELEPHANT, HORSE, ELEPHANT, HORSE], sort_order: 4 },
];

/** 상차림 시딩 (같은 코드가 없을 때만) */
export class SetupSeeder {
  constructor(private readonly em: EntityManager) {}

  async seedSetup(): Promise<boolean> {
    for (const s of SETUPS) {
      if (!(await this.em.findOne(Setup, { code: s.code, deleted_at: null }))) {
        this.em.create(Setup, s);
        console.log(`상차림 생성: ${s.code}`);
      }
    }
    await this.em.flush();
    return true;
  }
}
