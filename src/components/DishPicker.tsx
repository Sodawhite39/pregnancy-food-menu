import { useState, useMemo } from 'react';
import { X, Search, Plus } from 'lucide-react';
import type { Dish, MealType } from '@/data/types';
import { DISHES } from '@/data/dishes';
import { NutriTag } from '@/components/NutriTag';

interface Props {
  mealType: MealType;
  /** 已在菜单中的菜品 ID，用于过滤 */
  excludeIds: string[];
  onPick: (dishId: string) => void;
  onClose: () => void;
}

export function DishPicker({ mealType, excludeIds, onPick, onClose }: Props) {
  const [keyword, setKeyword] = useState('');

  const candidates = useMemo(() => {
    const exSet = new Set(excludeIds);
    const kw = keyword.trim();
    return DISHES.filter((d) => d.mealTypes.includes(mealType) && !exSet.has(d.id))
      .filter((d) => kw === '' || d.name.includes(kw));
  }, [mealType, excludeIds, keyword]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink-900/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-cream-100 rounded-t-3xl w-full max-w-[480px] max-h-[75vh] flex flex-col animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 头部 */}
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <h3 className="font-serif font-bold text-lg text-ink-900">添加菜品</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-cream-200 active:scale-90 transition"
            aria-label="关闭"
          >
            <X className="w-5 h-5 text-ink-500" />
          </button>
        </div>

        {/* 搜索框 */}
        <div className="px-5 pb-3">
          <div className="flex items-center gap-2 bg-white rounded-2xl px-4 py-2.5">
            <Search className="w-4 h-4 text-ink-500 shrink-0" />
            <input
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="搜索菜名"
              className="flex-1 bg-transparent outline-none text-sm text-ink-900 placeholder:text-ink-500"
            />
          </div>
        </div>

        {/* 列表 */}
        <div className="flex-1 overflow-y-auto px-5 pb-5 space-y-2">
          {candidates.map((dish: Dish) => (
            <button
              key={dish.id}
              onClick={() => {
                onPick(dish.id);
                onClose();
              }}
              className="w-full bg-white rounded-2xl p-3 flex gap-3 items-center active:scale-[0.98] transition text-left"
            >
              <div className="w-12 h-12 rounded-xl bg-cream-200 flex items-center justify-center text-2xl shrink-0">
                {dish.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-ink-900 truncate">{dish.name}</h4>
                <div className="flex flex-wrap gap-1 mt-1">
                  {dish.nutritionTags.slice(0, 2).map((t) => (
                    <NutriTag key={t} tag={t} />
                  ))}
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-xs text-ink-500">{dish.calories}千卡</p>
                <p className="text-xs text-ink-500 mt-1">{dish.cookTime}分钟</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-terracotta-100 flex items-center justify-center shrink-0">
                <Plus className="w-4 h-4 text-terracotta-500" />
              </div>
            </button>
          ))}
          {candidates.length === 0 && (
            <p className="text-center text-sm text-ink-300 py-8">
              没有更多可添加的菜品
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
