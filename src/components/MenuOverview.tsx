import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { Menu } from '@/data/types';
import { findDishById } from '@/lib/recommend';
import { MEAL_TYPES } from '@/data/constants';

export function MenuOverview({ menu }: { menu: Menu }) {
  const totalCalories = menu.items.reduce((sum, item) => {
    const d = findDishById(item.dishId);
    return sum + (d?.calories ?? 0);
  }, 0);

  return (
    <Link
      to={`/menu/${menu.id}`}
      className="card p-4 block active:scale-[0.98] transition"
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-serif font-bold text-ink-900">今日菜单</h2>
        <span className="text-xs text-ink-500 flex items-center gap-0.5">
          共 {totalCalories} 千卡
          <ChevronRight className="w-4 h-4" />
        </span>
      </div>
      <div className="space-y-2.5">
        {MEAL_TYPES.map(({ value, label, emoji }) => {
          const items = menu.items.filter((i) => i.mealType === value);
          return (
            <div key={value} className="flex gap-2 items-start">
              <span className="text-xs shrink-0 w-14 flex items-center gap-1 text-ink-700 font-medium">
                <span>{emoji}</span>
                {label}
              </span>
              <div className="flex-1 flex flex-wrap gap-1.5">
                {items.length === 0 && (
                  <span className="text-xs text-ink-300">—</span>
                )}
                {items.map((item) => {
                  const dish = findDishById(item.dishId);
                  if (!dish) return null;
                  return (
                    <span
                      key={item.dishId}
                      className="inline-flex items-center gap-1 bg-cream-200 rounded-lg px-2 py-1 text-xs text-ink-700"
                    >
                      <span>{dish.emoji}</span>
                      {dish.name}
                    </span>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </Link>
  );
}
