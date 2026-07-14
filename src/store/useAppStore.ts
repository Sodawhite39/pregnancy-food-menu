import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  Menu,
  MenuDish,
  Preference,
  PregnancyStage,
  MealType,
} from '@/data/types';
import {
  generateMenu as genMenu,
  getReplacement,
  findDishById,
} from '@/lib/recommend';

interface AppState {
  preference: Preference;
  menus: Menu[];

  setStage: (stage: PregnancyStage) => void;
  toggleAvoid: (ingredient: string) => void;
  toggleFocus: (tag: string) => void;
  setPreference: (p: Partial<Preference>) => void;

  /** 生成今日菜单，返回 menuId */
  generateToday: () => string;
  /** 换一道菜 */
  replaceDish: (menuId: string, oldDishId: string) => void;
  /** 删除一道菜 */
  removeDish: (menuId: string, dishId: string) => void;
  /** 添加一道菜 */
  addDish: (menuId: string, dishId: string, mealType: MealType) => void;
  /** 确认菜单 */
  confirmMenu: (menuId: string) => void;

  getTodayMenu: () => Menu | undefined;
  getMenu: (id: string) => Menu | undefined;
}

function todayStr(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function genId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

const DEFAULT_PREFERENCE: Preference = {
  pregnancyStage: 'mid',
  avoidIngredients: [],
  nutritionFocus: [],
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      preference: DEFAULT_PREFERENCE,
      menus: [],

      setStage: (stage) =>
        set((state) => ({
          preference: {
            ...state.preference,
            pregnancyStage: stage,
            nutritionFocus: [],
          },
        })),

      toggleAvoid: (ingredient) =>
        set((state) => {
          const list = state.preference.avoidIngredients;
          const has = list.includes(ingredient);
          return {
            preference: {
              ...state.preference,
              avoidIngredients: has
                ? list.filter((i) => i !== ingredient)
                : [...list, ingredient],
            },
          };
        }),

      toggleFocus: (tag) =>
        set((state) => {
          const list = state.preference.nutritionFocus;
          const has = list.includes(tag);
          return {
            preference: {
              ...state.preference,
              nutritionFocus: has
                ? list.filter((t) => t !== tag)
                : [...list, tag],
            },
          };
        }),

      setPreference: (p) =>
        set((state) => ({ preference: { ...state.preference, ...p } })),

      generateToday: () => {
        const { preference } = get();
        const suggestions = genMenu(
          preference.pregnancyStage,
          preference.avoidIngredients,
          preference.nutritionFocus,
        );
        const items: MenuDish[] = suggestions.map(({ dish, mealType }) => ({
          dishId: dish.id,
          mealType,
        }));
        const menu: Menu = {
          id: genId(),
          date: todayStr(),
          items,
          status: 'draft',
          createdAt: Date.now(),
        };
        set((state) => ({
          menus: [menu, ...state.menus.filter((m) => m.date !== todayStr())],
        }));
        return menu.id;
      },

      replaceDish: (menuId, oldDishId) => {
        const { preference, menus } = get();
        const menu = menus.find((m) => m.id === menuId);
        if (!menu) return;
        const oldDish = findDishById(oldDishId);
        if (!oldDish) return;
        const menuItem = menu.items.find((i) => i.dishId === oldDishId);
        if (!menuItem) return;
        const usedIds = menu.items.map((i) => i.dishId);
        const replacement = getReplacement(
          oldDish,
          menuItem.mealType,
          preference.pregnancyStage,
          usedIds,
          preference.avoidIngredients,
          preference.nutritionFocus,
        );
        if (!replacement) return;
        set({
          menus: menus.map((m) =>
            m.id === menuId
              ? {
                  ...m,
                  items: m.items.map((i) =>
                    i.dishId === oldDishId
                      ? { dishId: replacement.id, mealType: i.mealType }
                      : i,
                  ),
                }
              : m,
          ),
        });
      },

      removeDish: (menuId, dishId) =>
        set((state) => ({
          menus: state.menus.map((m) =>
            m.id === menuId
              ? { ...m, items: m.items.filter((i) => i.dishId !== dishId) }
              : m,
          ),
        })),

      addDish: (menuId, dishId, mealType) =>
        set((state) => ({
          menus: state.menus.map((m) =>
            m.id === menuId
              ? {
                  ...m,
                  items: m.items.some((i) => i.dishId === dishId)
                    ? m.items
                    : [...m.items, { dishId, mealType }],
                }
              : m,
          ),
        })),

      confirmMenu: (menuId) =>
        set((state) => ({
          menus: state.menus.map((m) =>
            m.id === menuId ? { ...m, status: 'confirmed' } : m,
          ),
        })),

      getTodayMenu: () => {
        const today = todayStr();
        return get().menus.find((m) => m.date === today);
      },

      getMenu: (id) => get().menus.find((m) => m.id === id),
    }),
    { name: 'pregnancy-food-storage' },
  ),
);
