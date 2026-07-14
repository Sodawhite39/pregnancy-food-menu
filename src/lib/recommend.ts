import type { Dish, MealType, PregnancyStage } from '@/data/types';
import { DISHES } from '@/data/dishes';
import { stageFocus } from '@/data/constants';

/** 打乱数组（Fisher-Yates），返回新数组 */
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export interface MenuSuggestion {
  dish: Dish;
  mealType: MealType;
}

/** 每餐推荐菜品数量 */
const DISHES_PER_MEAL: Record<MealType, number> = {
  breakfast: 1,
  lunch: 3,
  dinner: 3,
};

/**
 * 智能推荐算法（MVP）：
 * 1. 按孕期阶段过滤
 * 2. 排除命中忌口食材的菜品
 * 3. 按营养侧重加分排序
 * 4. 每餐从候选池随机抽取，保证类别搭配均衡
 */
export function generateMenu(
  stage: PregnancyStage,
  avoidIngredients: string[] = [],
  nutritionFocus: string[] = [],
): MenuSuggestion[] {
  const focus = nutritionFocus.length > 0 ? nutritionFocus : stageFocus(stage);

  // 1. 按孕期阶段过滤 + 排除忌口
  const candidates = DISHES.filter((dish) => {
    if (!dish.suitStages.includes(stage)) return false;
    const avoidHit = avoidIngredients.some((avoid) =>
      dish.ingredients.some((ing) => ing.name.includes(avoid)) ||
      dish.name.includes(avoid),
    );
    return !avoidHit;
  });

  // 2. 计算营养侧重得分并排序
  const scored = candidates.map((dish) => ({
    dish,
    score: dish.nutritionTags.filter((t) => focus.includes(t)).length,
  }));
  scored.sort((a, b) => b.score - a.score);

  const result: MenuSuggestion[] = [];
  const usedIds = new Set<string>();

  (['breakfast', 'lunch', 'dinner'] as MealType[]).forEach((mealType) => {
    const mealPool = scored.filter(
      ({ dish }) =>
        dish.mealTypes.includes(mealType) && !usedIds.has(dish.id),
    );

    const highScore = mealPool.filter((s) => s.score > 0);
    const normal = mealPool.filter((s) => s.score === 0);
    const pool = shuffle(highScore).concat(shuffle(normal));
    const need = DISHES_PER_MEAL[mealType];

    const selectedCategoryCount: Record<string, number> = {};
    const picked: Dish[] = [];

    for (const { dish } of pool) {
      if (picked.length >= need) break;
      const catCount = selectedCategoryCount[dish.category] ?? 0;
      if (catCount >= 1 && dish.category !== '主食' && picked.length < need) {
        continue;
      }
      picked.push(dish);
      usedIds.add(dish.id);
      selectedCategoryCount[dish.category] = catCount + 1;
    }

    // 类别均衡策略选不够则补足
    for (const { dish } of pool) {
      if (picked.length >= need) break;
      if (!usedIds.has(dish.id)) {
        picked.push(dish);
        usedIds.add(dish.id);
      }
    }

    picked.forEach((dish) => result.push({ dish, mealType }));
  });

  return result;
}

/** 从候选池中取一道未使用的替换菜 */
export function getReplacement(
  currentDish: Dish,
  mealType: MealType,
  stage: PregnancyStage,
  usedIds: string[],
  avoidIngredients: string[] = [],
  nutritionFocus: string[] = [],
): Dish | null {
  const focus = nutritionFocus.length > 0 ? nutritionFocus : stageFocus(stage);
  const used = new Set(usedIds);

  const pool = DISHES.filter((dish) => {
    if (dish.id === currentDish.id) return false;
    if (used.has(dish.id)) return false;
    if (!dish.suitStages.includes(stage)) return false;
    if (!dish.mealTypes.includes(mealType)) return false;
    const avoidHit = avoidIngredients.some((avoid) =>
      dish.ingredients.some((ing) => ing.name.includes(avoid)) ||
      dish.name.includes(avoid),
    );
    return !avoidHit;
  });

  if (pool.length === 0) return null;

  pool.sort(
    (a, b) =>
      b.nutritionTags.filter((t) => focus.includes(t)).length -
      a.nutritionTags.filter((t) => focus.includes(t)).length,
  );

  const top = pool.slice(0, Math.min(3, pool.length));
  return top[Math.floor(Math.random() * top.length)];
}

/** 按 id 查找菜品 */
export function findDishById(id: string): Dish | undefined {
  return DISHES.find((d) => d.id === id);
}
