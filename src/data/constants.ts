import type { PregnancyStage, MealType } from './types';

export const PREGNANCY_STAGES: {
  value: PregnancyStage;
  label: string;
  weeks: string;
  desc: string;
  focus: string[];
}[] = [
  {
    value: 'early',
    label: '孕早期',
    weeks: '第 1-13 周',
    desc: '胎儿神经管发育关键期，叶酸需求高，易孕吐，饮食宜清淡易消化。',
    focus: ['富含叶酸', '清淡易消化', '缓解孕吐'],
  },
  {
    value: 'mid',
    label: '孕中期',
    weeks: '第 14-27 周',
    desc: '胎儿快速生长，对钙、铁、蛋白质和 DHA 需求增加，食欲好转。',
    focus: ['补钙', '补铁', '高蛋白', '富含DHA'],
  },
  {
    value: 'late',
    label: '孕晚期',
    weeks: '第 28-40 周',
    desc: '胎儿体重增长快，注意补铁防贫血，控制体重与盐分，预防水肿。',
    focus: ['补铁', '低脂', '高纤维', '控制体重'],
  },
];

export const MEAL_TYPES: {
  value: MealType;
  label: string;
  emoji: string;
  time: string;
}[] = [
  { value: 'breakfast', label: '早餐', emoji: '🌅', time: '07:00 - 08:30' },
  { value: 'lunch', label: '午餐', emoji: '☀️', time: '11:30 - 12:30' },
  { value: 'dinner', label: '晚餐', emoji: '🌙', time: '17:30 - 18:30' },
];

export const NUTRITION_TAG_STYLES: Record<string, string> = {
  '富含叶酸': 'bg-sage-100 text-sage-700',
  '补铁': 'bg-terracotta-100 text-terracotta-600',
  '补钙': 'bg-honey-400/20 text-honey-500',
  '高蛋白': 'bg-sage-100 text-sage-700',
  '富含DHA': 'bg-terracotta-100 text-terracotta-600',
  '高纤维': 'bg-sage-100 text-sage-700',
  '清淡易消化': 'bg-cream-200 text-ink-700',
  '缓解孕吐': 'bg-honey-400/20 text-honey-500',
  '低脂': 'bg-sage-100 text-sage-700',
  '控制体重': 'bg-terracotta-100 text-terracotta-600',
  '富含维生素': 'bg-sage-100 text-sage-700',
};

export const AVOID_OPTIONS = [
  '海鲜',
  '辛辣',
  '生冷',
  '芒果',
  '荔枝',
  '桂圆',
  '甲鱼',
  '螃蟹',
  '薏米',
  '马齿苋',
];

export const CATEGORY_STYLES: Record<string, string> = {
  '主食': 'bg-cream-200 text-ink-700',
  '荤菜': 'bg-terracotta-100 text-terracotta-600',
  '素菜': 'bg-sage-100 text-sage-700',
  '汤羹': 'bg-honey-400/20 text-honey-500',
  '甜品': 'bg-terracotta-100 text-terracotta-600',
  '饮品': 'bg-sage-100 text-sage-700',
};

export function stageLabel(stage: PregnancyStage): string {
  return PREGNANCY_STAGES.find((s) => s.value === stage)?.label ?? '';
}

export function stageFocus(stage: PregnancyStage): string[] {
  return PREGNANCY_STAGES.find((s) => s.value === stage)?.focus ?? [];
}

export function mealLabel(meal: MealType): string {
  return MEAL_TYPES.find((m) => m.value === meal)?.label ?? '';
}
