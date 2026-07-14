import { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { ChefHat, Circle, CheckCircle2 } from 'lucide-react';
import { decodeShareData, type SharePayload } from '@/lib/share';
import { MEAL_TYPES } from '@/data/constants';
import { PageShell } from '@/components/PageShell';
import { EmptyState } from '@/components/Empty';
import { NutriTag } from '@/components/NutriTag';
import { cn } from '@/lib/utils';
import type { Dish } from '@/data/types';

type TabKey = 'overview' | 'ingredients' | 'steps';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'overview', label: '菜单总览' },
  { key: 'ingredients', label: '食材清单' },
  { key: 'steps', label: '制作步骤' },
];

export default function Share() {
  const { token } = useParams();
  const [tab, setTab] = useState<TabKey>('overview');

  const data = token ? decodeShareData(token) : null;

  if (!data) {
    return (
      <PageShell nav={false}>
        <EmptyState
          emoji="😅"
          title="链接已失效"
          desc="请让孕妈重新生成分享链接"
        />
      </PageShell>
    );
  }

  return (
    <PageShell nav={false}>
      {/* 顶部标题区 */}
      <div className="px-4 pt-6 pb-4 bg-gradient-to-b from-cream-200 to-cream-100">
        <div className="flex items-center gap-2.5">
          <div className="w-11 h-11 rounded-2xl bg-terracotta-100 flex items-center justify-center shrink-0">
            <ChefHat className="w-5 h-5 text-terracotta-500" />
          </div>
          <div className="min-w-0">
            <h1 className="font-serif font-black text-xl text-ink-900">
              今日备餐清单
            </h1>
            <p className="text-xs text-ink-500">{data.date}</p>
          </div>
        </div>
      </div>

      {/* Tab 栏 sticky */}
      <div className="sticky top-0 z-20 bg-cream-100/95 backdrop-blur-md border-b border-cream-200">
        <div className="flex">
          {TABS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={cn(
                'flex-1 py-3 text-sm font-medium transition',
                tab === key
                  ? 'text-terracotta-500 border-b-2 border-terracotta-400'
                  : 'text-ink-500 border-b-2 border-transparent',
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-4 pb-10">
        {tab === 'overview' && <OverviewTab data={data} />}
        {tab === 'ingredients' && <IngredientsTab data={data} />}
        {tab === 'steps' && <StepsTab data={data} />}
      </div>
    </PageShell>
  );
}

/** 构建 dishId -> Dish 查找表 */
function useDishMap(dishes: Dish[]): Map<string, Dish> {
  return useMemo(() => {
    const m = new Map<string, Dish>();
    dishes.forEach((d) => m.set(d.id, d));
    return m;
  }, [dishes]);
}

// ---- 菜单总览 ----
function OverviewTab({ data }: { data: SharePayload }) {
  const dishMap = useDishMap(data.dishes);

  const totalCal = data.items.reduce(
    (s, i) => s + (dishMap.get(i.dishId)?.calories ?? 0),
    0,
  );

  return (
    <div className="space-y-5">
      <div className="card p-3 flex items-center justify-between">
        <span className="text-sm text-ink-700">全天总热量</span>
        <span className="font-serif font-bold text-terracotta-500">
          {totalCal} 千卡
        </span>
      </div>
      {MEAL_TYPES.map(({ value, label, emoji, time }) => {
        const items = data.items.filter((i) => i.mealType === value);
        if (items.length === 0) return null;
        const mealCal = items.reduce(
          (s, i) => s + (dishMap.get(i.dishId)?.calories ?? 0),
          0,
        );
        return (
          <div key={value}>
            <div className="flex items-center justify-between mb-2.5">
              <h2 className="font-serif font-bold text-ink-900 flex items-center gap-1.5">
                <span>{emoji}</span>
                {label}
              </h2>
              <span className="text-xs text-ink-500">
                {time} · {mealCal}千卡
              </span>
            </div>
            <div className="space-y-2">
              {items.map((item) => {
                const dish = dishMap.get(item.dishId);
                if (!dish) return null;
                return (
                  <div
                    key={item.dishId}
                    className="card p-3 flex gap-3 items-center"
                  >
                    <div className="w-12 h-12 rounded-xl bg-cream-200 flex items-center justify-center text-2xl shrink-0">
                      {dish.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-ink-900 truncate">
                        {dish.name}
                      </h3>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {dish.nutritionTags.slice(0, 2).map((t) => (
                          <NutriTag key={t} tag={t} />
                        ))}
                      </div>
                    </div>
                    <span className="text-xs text-ink-500 shrink-0">
                      {dish.calories}千卡
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ---- 食材清单 ----
function IngredientsTab({ data }: { data: SharePayload }) {
  const dishMap = useDishMap(data.dishes);

  const ingredients = useMemo(() => {
    const map = new Map<string, string>();
    data.items.forEach((item) => {
      const dish = dishMap.get(item.dishId);
      if (!dish) return;
      dish.ingredients.forEach((ing) => {
        if (!map.has(ing.name)) {
          map.set(ing.name, ing.amount);
        }
      });
    });
    return Array.from(map.entries()).map(([name, amount]) => ({
      name,
      amount,
    }));
  }, [data.items, dishMap]);

  const [checked, setChecked] = useState<Set<string>>(new Set());
  const toggle = (name: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  return (
    <div className="space-y-3">
      <div className="card p-3 flex items-center justify-between">
        <span className="text-sm text-ink-700">采购进度</span>
        <span className="font-serif font-bold text-sage-500">
          已购 {checked.size}/{ingredients.length}
        </span>
      </div>
      {ingredients.map(({ name, amount }) => {
        const isChecked = checked.has(name);
        return (
          <button
            key={name}
            onClick={() => toggle(name)}
            className="card w-full p-3 flex items-center gap-3 active:scale-[0.98] transition"
          >
            {isChecked ? (
              <CheckCircle2 className="w-5 h-5 text-sage-400 shrink-0" />
            ) : (
              <Circle className="w-5 h-5 text-ink-300 shrink-0" />
            )}
            <div className="flex-1 flex items-center justify-between text-left">
              <span
                className={cn(
                  'font-medium',
                  isChecked ? 'text-ink-300 line-through' : 'text-ink-900',
                )}
              >
                {name}
              </span>
              <span className="text-xs text-ink-500">{amount}</span>
            </div>
          </button>
        );
      })}
      {ingredients.length === 0 && (
        <p className="text-center text-sm text-ink-300 py-8">暂无食材</p>
      )}
    </div>
  );
}

// ---- 制作步骤 ----
function StepsTab({ data }: { data: SharePayload }) {
  const dishMap = useDishMap(data.dishes);

  const dishes = useMemo(() => {
    return data.items
      .map((i) => dishMap.get(i.dishId))
      .filter((d): d is Dish => Boolean(d));
  }, [data.items, dishMap]);

  // key: `${dishId}-${stepIndex}`
  const [done, setDone] = useState<Set<string>>(new Set());
  const toggle = (key: string) => {
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  return (
    <div className="space-y-4">
      {dishes.map((dish) => (
        <div key={dish.id} className="card p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">{dish.emoji}</span>
            <h3 className="font-serif font-bold text-ink-900">{dish.name}</h3>
          </div>
          <ol className="space-y-2.5">
            {dish.steps.map((step, idx) => {
              const key = `${dish.id}-${idx}`;
              const isDone = done.has(key);
              return (
                <li key={idx}>
                  <button
                    onClick={() => toggle(key)}
                    className="w-full flex gap-2.5 text-left active:scale-[0.99] transition"
                  >
                    <span className="shrink-0 mt-0.5">
                      {isDone ? (
                        <CheckCircle2 className="w-5 h-5 text-sage-400" />
                      ) : (
                        <span className="w-5 h-5 rounded-full border-2 border-cream-300 flex items-center justify-center text-xs text-ink-500 font-bold">
                          {idx + 1}
                        </span>
                      )}
                    </span>
                    <div className="flex-1">
                      <p
                        className={cn(
                          'text-sm leading-relaxed',
                          isDone
                            ? 'text-ink-300 line-through'
                            : 'text-ink-700',
                        )}
                      >
                        {step.desc}
                      </p>
                      {step.duration && (
                        <span className="inline-block mt-1 tag bg-cream-200 text-ink-500">
                          约 {step.duration} 分钟
                        </span>
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      ))}
      {dishes.length === 0 && (
        <p className="text-center text-sm text-ink-300 py-8">暂无菜品</p>
      )}
    </div>
  );
}
