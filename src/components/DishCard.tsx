import { Link } from 'react-router-dom';
import { Clock, Flame } from 'lucide-react';
import type { Dish } from '@/data/types';
import { CATEGORY_STYLES } from '@/data/constants';
import { NutriTag } from './NutriTag';
import { cn } from '@/lib/utils';

export function DishCard({ dish }: { dish: Dish }) {
  return (
    <Link
      to={`/dishes/${dish.id}`}
      className="card p-3.5 flex gap-3 active:scale-[0.98] transition"
    >
      <div className="w-16 h-16 rounded-2xl bg-cream-200 flex items-center justify-center text-3xl shrink-0">
        {dish.emoji}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-serif font-bold text-ink-900 truncate">
            {dish.name}
          </h3>
          <span className={cn('tag shrink-0', CATEGORY_STYLES[dish.category])}>
            {dish.category}
          </span>
        </div>
        <p className="text-xs text-ink-500 mt-1 line-clamp-2">
          {dish.description}
        </p>
        <div className="flex flex-wrap gap-1 mt-2">
          {dish.nutritionTags.slice(0, 3).map((t) => (
            <NutriTag key={t} tag={t} />
          ))}
        </div>
        <div className="flex items-center gap-3 mt-2 text-xs text-ink-500">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {dish.cookTime}分钟
          </span>
          <span className="flex items-center gap-1">
            <Flame className="w-3 h-3" />
            {dish.calories}千卡
          </span>
        </div>
      </div>
    </Link>
  );
}
