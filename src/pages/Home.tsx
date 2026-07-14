import { useNavigate } from 'react-router-dom';
import { Sparkles, BookOpen, Baby } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { PREGNANCY_STAGES } from '@/data/constants';
import { PageShell } from '@/components/PageShell';
import { EmptyState } from '@/components/Empty';
import { MenuOverview } from '@/components/MenuOverview';

export default function Home() {
  const navigate = useNavigate();
  const { preference, generateToday, getTodayMenu } = useAppStore();
  const todayMenu = getTodayMenu();
  const stage =
    PREGNANCY_STAGES.find((s) => s.value === preference.pregnancyStage)!;

  const handleGenerate = () => {
    const id = generateToday();
    navigate(`/menu/${id}`);
  };

  return (
    <PageShell>
      <div className="px-4 pt-6 pb-3">
        <p className="text-sm text-terracotta-400 font-medium tracking-wide">
          孕期食光
        </p>
        <h1 className="font-serif font-black text-2xl text-ink-900 mt-0.5">
          今日吃什么？
        </h1>
      </div>

      {/* 孕期状态条 */}
      <div className="mx-4 mb-5 rounded-3xl bg-gradient-to-br from-terracotta-100 to-cream-200 p-4 shadow-inner-soft">
        <div className="flex items-center gap-2 mb-1.5">
          <Baby className="w-4 h-4 text-terracotta-500" />
          <span className="font-bold text-terracotta-600">{stage.label}</span>
          <span className="text-xs text-ink-500">{stage.weeks}</span>
        </div>
        <p className="text-xs text-ink-700 leading-relaxed">{stage.desc}</p>
        <div className="flex flex-wrap gap-1.5 mt-2.5">
          {stage.focus.map((t) => (
            <span
              key={t}
              className="tag bg-white/70 text-sage-600"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* 今日菜单 */}
      <div className="px-4">
        {todayMenu ? (
          <MenuOverview menu={todayMenu} />
        ) : (
          <EmptyState
            emoji="🍽️"
            title="还没有今日菜单"
            desc="点击下方按钮，根据你的孕期阶段智能生成今日三餐"
            action={
              <button
                onClick={handleGenerate}
                className="btn-primary inline-flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" /> 生成今日菜单
              </button>
            }
          />
        )}
      </div>

      {/* 快捷操作 */}
      <div className="px-4 mt-6">
        <h2 className="font-serif font-bold text-ink-900 mb-3">快捷操作</h2>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleGenerate}
            className="card p-4 text-left active:scale-95 transition"
          >
            <div className="w-10 h-10 rounded-xl bg-terracotta-100 flex items-center justify-center mb-2">
              <Sparkles className="w-5 h-5 text-terracotta-500" />
            </div>
            <p className="font-bold text-ink-900 text-sm">生成菜单</p>
            <p className="text-xs text-ink-500 mt-0.5">智能推荐三餐</p>
          </button>
          <button
            onClick={() => navigate('/dishes')}
            className="card p-4 text-left active:scale-95 transition"
          >
            <div className="w-10 h-10 rounded-xl bg-sage-100 flex items-center justify-center mb-2">
              <BookOpen className="w-5 h-5 text-sage-500" />
            </div>
            <p className="font-bold text-ink-900 text-sm">菜品库</p>
            <p className="text-xs text-ink-500 mt-0.5">浏览所有菜品</p>
          </button>
        </div>
      </div>
    </PageShell>
  );
}
