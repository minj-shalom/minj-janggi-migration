import { EntityManager } from "@mikro-orm/core";
import { TimeControl } from "../entities/time-control.entity.js";

/** 기본 시간 규칙 - 한 쪽당 본시간 5분, 다 쓰면 30초 초읽기 3회 */
const TIME_CONTROLS = [
  {
    code: "MAIN_5M_BYOYOMI_30S_X3",
    name: "5분 + 초읽기 30초 3회",
    main_seconds: 5 * 60,
    byoyomi_seconds: 30,
    byoyomi_periods: 3,
    is_default: true,
  },
];

/**
 * 시간 규칙 시딩 (같은 코드가 없을 때만)
 * - 기본(is_default) 시간 규칙은 하나만 둘 수 있어서, 이미 다른 기본이 있으면 기본 지정 없이 만듭니다.
 */
export class TimeControlSeeder {
  constructor(private readonly em: EntityManager) {}

  async seedTimeControl(): Promise<boolean> {
    for (const t of TIME_CONTROLS) {
      if (await this.em.findOne(TimeControl, { code: t.code, deleted_at: null })) continue;
      const hasDefault = !!(await this.em.findOne(TimeControl, { is_default: true, deleted_at: null }));
      this.em.create(TimeControl, { ...t, is_default: t.is_default && !hasDefault });
      console.log(`시간 규칙 생성: ${t.code}`);
    }
    await this.em.flush();
    return true;
  }
}
