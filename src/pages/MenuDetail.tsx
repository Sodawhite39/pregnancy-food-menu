import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { RefreshCw, Trash2, Check, Share2, Plus } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { findDishById } from '@/lib/recommend';
import { MEAL_TYPES } from '@/data/constants';
import { TopBar } from '@/components/TopBar';
import { PageShell } from '@/components/PageShell';
import { NutriTag } from '@/components/NutriTag';
import { ShareModal } from '@/components/ShareModal';
import { DishPicker } from '@/components/DishPicker';
import { EmptyState } from '@/components/Empty';
import type { Dish, MealType } from '@/data/types';

export default function MenuDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getMenu, replaceDish, removeDish, addDish, confirmMenu } = useAppStore();
  const [showShare, setShowShare] = useState(false);
  const [pickerMeal, setPickerMeal] = useState<MealType | null>(null);

  const menu = id ? getMenu(id) : undefined;

  if (!menu) {
    return (
      <PageShell nav={false}>
        <TopBar title="菜单详情" />
        <EmptyState
          emoji="🤔"
          title="菜单不存在"
          desc="可能已被清除"
          action={
            <button onClick={() => navigate('/')} className="btn-ghost">
              回首页
            </button>
          }
        />
      </PageShell>
    );
  }

  const dishes: Dish[] = menu.items
    .map((i) => findDishById(i.dishId))
    .filter((d): d is Dish => Boolean(d));

  const handleConfirm = () => {
    confirmMenu(menu.id);
    setShowShare(true);
  };

  const isDraft = menu.status === 'draft';

  return (
    <PageShell nav={false}>
      <TopBar
        title="今日菜单"
        subtitle={`${menu.date} · ${isDraft ? '草稿中' : '已确认'}`}
      />
      <div className="px-4 py-4 pb-28 space-y-5">
        {MEAL_TYPES.map(({ value, label, emoji, time }) => {
          const mealItems = menu.items.filter((i) => i.mealType === value);
          const mealCal = mealItems.reduce(
            (s, i) => s + (findDishById(i.dishId)?.calories ?? 0),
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
                {mealItems.map((item) => {
                  const dish = findDishById(item.dishId);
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
                          {dish.nutritionTags
                            .slice(0, 2)
                            .map((t) => (
                              <NutriTag key={t} tag={t} />
                            ))}
                        </div>
                      </div>
                      {isDraft && (
                        <div className="flex flex-col gap-1.5 shrink-0">
                          <button
                            onClick={() => replaceDish(menu.id, dish.id)}
                            className="w-8 h-8 rounded-lg bg-cream-200 flex items-center justify-center active:scale-90 transition"
                            aria-label="换一道"
                          >
                            <RefreshCw className="w-4 h-4 text-terracotta-500" />
                          </button>
                          <button
                            onClick={() => removeDish(menu.id, dish.id)}
                            className="w-8 h-8 rounded-lg bg-cream-200 flex items-center justify-center active:scale-90 transition"
                            aria-label="删除"
                          >
                            <Trash2 className="w-4 h-4 text-ink-500" />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
                {mealItems.length === 0 && (
                  <p className="text-xs text-ink-300 text-center py-3">
                    暂无菜品
                  </p>
                )}
                {isDraft && (
                  <button
                    onClick={() => setPickerMeal(value)}
                    className="w-full mt-1 py-2.5 rounded-xl border border-dashed border-cream-300 flex items-center justify-center gap-1.5 text-sm text-terracotta-500 active:scale-95 transition"
                  >
                    <Plus className="w-4 h-4" /> 添加菜品
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 底部操作栏 */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white/90 backdrop-blur-md border-t border-cream-200 p-4 safe-bottom z-30">
        {isDraft ? (
          <button
            onClick={handleConfirm}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            <Check className="w-5 h-5" /> 确认并提交给老公
          </button>
        ) : (
          <button
            onClick={() => setShowShare(true)}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            <Share2 className="w-5 h-5" /> 查看分享链接
          </button>
        )}
      </div>

      {showShare && dishes.length > 0 && (
        <ShareModal
          menu={menu}
          dishes={dishes}
          onClose={() => setShowShare(false)}
        />
      )}

      {pickerMeal && (
        <DishPicker
          mealType={pickerMeal}
          excludeIds={menu.items.map((i) => i.dishId)}
          onPick={(dishId) => addDish(menu.id, dishId, pickerMeal)}
          onClose={() => setPickerMeal(null)}
        />
      )}
    </PageShell>
  );
}
