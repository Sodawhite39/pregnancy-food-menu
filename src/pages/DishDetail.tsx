import { useParams, useNavigate } from 'react-router-dom';
import { Clock, Flame, ChefHat } from 'lucide-react';
import { findDishById } from '@/lib/recommend';
import { CATEGORY_STYLES, PREGNANCY_STAGES } from '@/data/constants';
import { TopBar } from '@/components/TopBar';
import { PageShell } from '@/components/PageShell';
import { NutriTag } from '@/components/NutriTag';
import { EmptyState } from '@/components/Empty';
import type { Dish } from '@/data/types';
import { cn } from '@/lib/utils';

const DIFFICULTY_LABEL: Record<Dish['difficulty'], string> = {
  1: '简单',
  2: '中等',
  3: '较难',
};

export default function DishDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dish = id ? findDishById(id) : undefined;

  if (!dish) {
    return (
      <PageShell nav={false}>
        <TopBar title="菜品详情" />
        <EmptyState
          emoji="🤔"
          title="菜品不存在"
          desc="它可能已被移除"
          action={
            <button onClick={() => navigate('/dishes')} className="btn-ghost">
              去菜品库
            </button>
          }
        />
      </PageShell>
    );
  }

  const suitStages = dish.suitStages
    .map((s) => PREGNANCY_STAGES.find((p) => p.value === s))
    .filter((s): s is (typeof PREGNANCY_STAGES)[number] => Boolean(s));

  return (
    <PageShell nav={false}>
      <TopBar
        title={dish.name}
        subtitle={`${dish.calories}千卡 · ${dish.cookTime}分钟`}
      />
      <div className="px-4 py-4 space-y-5">
        {/* 顶部大图区 */}
        <div className="relative rounded-3xl bg-cream-200 py-10 flex items-center justify-center">
          <span className="text-7xl">{dish.emoji}</span>
          <span
            className={cn(
              'tag absolute top-3 right-3',
              CATEGORY_STYLES[dish.category],
            )}
          >
            {dish.category}
          </span>
        </div>

        {/* 信息卡 */}
        <div className="card p-4 grid grid-cols-3 gap-2 text-center">
          <div className="flex flex-col items-center gap-1">
            <Clock className="w-4 h-4 text-terracotta-500" />
            <span className="font-bold text-ink-900 text-sm">{dish.cookTime}</span>
            <span className="text-xs text-ink-500">分钟</span>
          </div>
          <div className="flex flex-col items-center gap-1 border-x border-cream-200">
            <span className="text-sm leading-none">
              {'⭐'.repeat(dish.difficulty)}
            </span>
            <span className="font-bold text-ink-900 text-sm">
              {DIFFICULTY_LABEL[dish.difficulty]}
            </span>
            <span className="text-xs text-ink-500">难度</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Flame className="w-4 h-4 text-terracotta-500" />
            <span className="font-bold text-ink-900 text-sm">{dish.calories}</span>
            <span className="text-xs text-ink-500">千卡</span>
          </div>
        </div>

        {/* 描述 */}
        <p className="text-sm text-ink-700 leading-relaxed">
          {dish.description}
        </p>

        {/* 营养标签区 */}
        <div>
          <h2 className="font-serif font-bold text-ink-900 mb-2.5">营养标签</h2>
          <div className="flex flex-wrap gap-1.5">
            {dish.nutritionTags.map((t) => (
              <NutriTag key={t} tag={t} />
            ))}
          </div>
        </div>

        {/* 食材清单 */}
        <div>
          <h2 className="font-serif font-bold text-ink-900 mb-2.5">食材清单</h2>
          <div className="card divide-y divide-cream-200">
            {dish.ingredients.map((ing) => (
              <div
                key={ing.name}
                className="flex items-center justify-between px-4 py-2.5"
              >
                <span className="text-sm text-ink-900">{ing.name}</span>
                <span className="text-sm text-ink-500">{ing.amount}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 制作步骤 */}
        <div>
          <h2 className="font-serif font-bold text-ink-900 mb-2.5">制作步骤</h2>
          <ol className="relative pl-6">
            <span className="absolute left-[7px] top-1 bottom-1 w-px bg-cream-300" />
            {dish.steps.map((step, idx) => (
              <li key={idx} className="relative pb-4 last:pb-0">
                <span className="absolute -left-6 top-0 w-3.5 h-3.5 rounded-full bg-terracotta-400 text-white text-[10px] font-bold flex items-center justify-center">
                  {idx + 1}
                </span>
                <p className="text-sm text-ink-700 leading-relaxed pr-1">
                  {step.desc}
                </p>
                {step.duration !== undefined && (
                  <span className="inline-block mt-1.5 tag bg-cream-200 text-ink-500">
                    约{step.duration}分钟
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>

        {/* 适用孕期阶段提示 */}
        <div className="card p-4">
          <h2 className="font-serif font-bold text-ink-900 mb-2 flex items-center gap-1.5">
            <ChefHat className="w-4 h-4 text-sage-500" />
            适用孕期阶段
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {suitStages.map((s) => (
              <span key={s.value} className="tag bg-sage-100 text-sage-700">
                {s.label} · {s.weeks}
              </span>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
