import { useState } from 'react';
import { Search } from 'lucide-react';
import { DISHES } from '@/data/dishes';
import { NUTRITION_TAG_STYLES } from '@/data/constants';
import { PageShell } from '@/components/PageShell';
import { DishCard } from '@/components/DishCard';
import { EmptyState } from '@/components/Empty';
import { cn } from '@/lib/utils';

const TAG_OPTIONS = Object.keys(NUTRITION_TAG_STYLES);

export default function Dishes() {
  const [keyword, setKeyword] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = DISHES.filter((dish) => {
    const kw = keyword.trim();
    const matchKw = kw === '' || dish.name.includes(kw);
    const matchTag = activeTag === null || dish.nutritionTags.includes(activeTag);
    return matchKw && matchTag;
  });

  return (
    <PageShell>
      {/* 标题区 */}
      <div className="px-4 pt-6 pb-3">
        <h1 className="font-serif font-black text-xl text-ink-900">菜品库</h1>
        <p className="text-sm text-ink-500 mt-1">
          共 {DISHES.length} 道孕期营养菜品
        </p>
      </div>

      {/* 搜索框 */}
      <div className="px-4">
        <div className="flex items-center gap-2 bg-cream-200 rounded-2xl px-4 py-2.5">
          <Search className="w-4 h-4 text-ink-500 shrink-0" />
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="搜索菜名"
            className="flex-1 bg-transparent outline-none text-sm text-ink-900 placeholder:text-ink-500"
          />
        </div>
      </div>

      {/* 营养标签横向筛选条 */}
      <div className="px-4 mt-3">
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
          <button
            onClick={() => setActiveTag(null)}
            className={cn(
              'tag shrink-0 transition',
              activeTag === null
                ? 'bg-terracotta-400 text-white'
                : 'bg-cream-200 text-ink-700',
            )}
          >
            全部
          </button>
          {TAG_OPTIONS.map((tag) => (
            <button
              key={tag}
              onClick={() =>
                setActiveTag((cur) => (cur === tag ? null : tag))
              }
              className={cn(
                'tag shrink-0 transition',
                activeTag === tag
                  ? 'bg-terracotta-400 text-white'
                  : 'bg-cream-200 text-ink-700',
              )}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* 菜品列表 */}
      <div className="px-4 mt-4">
        {filtered.length > 0 ? (
          <div className="space-y-2.5">
            {filtered.map((dish) => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
        ) : (
          <EmptyState
            emoji="🍽️"
            title="没有找到相关菜品"
            desc="换个关键词或筛选条件试试吧"
          />
        )}
      </div>
    </PageShell>
  );
}
