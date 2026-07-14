// 核心类型定义

export type MealType = 'breakfast' | 'lunch' | 'dinner';
export type PregnancyStage = 'early' | 'mid' | 'late';
export type DishCategory = '主食' | '荤菜' | '素菜' | '汤羹' | '甜品' | '饮品';

export interface Ingredient {
  name: string;
  amount: string;
}

export interface CookStep {
  desc: string;
  /** 该步骤预计耗时（分钟） */
  duration?: number;
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  category: DishCategory;
  mealTypes: MealType[];
  /** 营养标签，如 "补铁"、"富含叶酸" */
  nutritionTags: string[];
  /** 单份热量（千卡） */
  calories: number;
  ingredients: Ingredient[];
  steps: CookStep[];
  /** 适用的孕期阶段 */
  suitStages: PregnancyStage[];
  /** 烹饪总时长（分钟） */
  cookTime: number;
  /** 难度 1=简单 2=中等 3=较难 */
  difficulty: 1 | 2 | 3;
  /** 菜品 emoji，用于列表展示 */
  emoji: string;
}

export interface MenuDish {
  dishId: string;
  mealType: MealType;
}

export interface Menu {
  id: string;
  /** YYYY-MM-DD */
  date: string;
  items: MenuDish[];
  status: 'draft' | 'confirmed';
  createdAt: number;
}

export interface Preference {
  pregnancyStage: PregnancyStage;
  /** 忌口食材关键词 */
  avoidIngredients: string[];
  /** 营养侧重标签 */
  nutritionFocus: string[];
}
