import { PageShell } from '@/components/PageShell';
import { useAppStore } from '@/store/useAppStore';
import {
  PREGNANCY_STAGES,
  AVOID_OPTIONS,
  stageFocus,
} from '@/data/constants';
import { cn } from '@/lib/utils';

export default function Settings() {
  const { preference, setStage, toggleAvoid, toggleFocus } = useAppStore();
  const { pregnancyStage, avoidIngredients, nutritionFocus } = preference;
  const focusOptions = stageFocus(pregnancyStage);

  return (
    <PageShell nav>
      <div className="px-4 pt-6 pb-3">
        <h1 className="font-serif font-black text-xl text-ink-900">
          偏好设置
        </h1>
        <p className="text-sm text-ink-500 mt-0.5">个性化你的菜单推荐</p>
      </div>

      {/* 孕期阶段选择 */}
      <section className="px-4 mb-6">
        <h2 className="font-serif font-bold text-ink-900 mb-3">孕期阶段</h2>
        <div className="space-y-2.5">
          {PREGNANCY_STAGES.map((s) => {
            const selected = s.value === pregnancyStage;
            return (
              <button
                key={s.value}
                onClick={() => setStage(s.value)}
                className={cn(
                  'w-full text-left rounded-2xl p-4 border transition active:scale-[0.98]',
                  selected
                    ? 'border-terracotta-400 bg-terracotta-50'
                    : 'border-transparent bg-white',
                )}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-ink-900">{s.label}</span>
                  <span className="text-xs text-ink-500">{s.weeks}</span>
                </div>
                <p className="text-xs text-ink-700 leading-relaxed">{s.desc}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 营养侧重 */}
      <section className="px-4 mb-6">
        <h2 className="font-serif font-bold text-ink-900 mb-1">营养侧重</h2>
        <p className="text-xs text-ink-500 mb-3">
          选择你当前最关注的营养方向
        </p>
        <div className="flex flex-wrap gap-2">
          {focusOptions.map((tag) => {
            const selected = nutritionFocus.includes(tag);
            return (
              <button
                key={tag}
                onClick={() => toggleFocus(tag)}
                className={cn(
                  'tag px-3 py-1.5 text-sm transition active:scale-95',
                  selected
                    ? 'bg-sage-400 text-white'
                    : 'bg-cream-200 text-ink-700',
                )}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </section>

      {/* 忌口食材 */}
      <section className="px-4 mb-6">
        <h2 className="font-serif font-bold text-ink-900 mb-1">忌口食材</h2>
        <p className="text-xs text-ink-500 mb-3">
          选中的食材将不会出现在推荐菜单中
        </p>
        <div className="flex flex-wrap gap-2">
          {AVOID_OPTIONS.map((ing) => {
            const selected = avoidIngredients.includes(ing);
            return (
              <button
                key={ing}
                onClick={() => toggleAvoid(ing)}
                className={cn(
                  'tag px-3 py-1.5 text-sm transition active:scale-95',
                  selected
                    ? 'bg-terracotta-400 text-white'
                    : 'bg-cream-200 text-ink-700',
                )}
              >
                {ing}
              </button>
            );
          })}
        </div>
      </section>

      <div className="px-4 pb-6">
        <p className="text-xs text-ink-300 text-center">设置会自动保存</p>
      </div>
    </PageShell>
  );
}
