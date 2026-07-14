import type { ReactNode } from 'react';

export function EmptyState({
  emoji,
  title,
  desc,
  action,
}: {
  emoji: string;
  title: string;
  desc?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center px-8 py-16">
      <div className="w-20 h-20 rounded-3xl bg-cream-200 flex items-center justify-center text-4xl mb-4">
        {emoji}
      </div>
      <h3 className="font-serif font-bold text-ink-900 text-lg">{title}</h3>
      {desc && <p className="text-sm text-ink-500 mt-1.5 max-w-xs">{desc}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
