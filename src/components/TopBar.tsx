import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import type { ReactNode } from 'react';

export function TopBar({
  title,
  subtitle,
  right,
}: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
}) {
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-30 bg-cream-100/90 backdrop-blur-md px-4 py-3 flex items-center gap-3 border-b border-cream-200">
      <button
        onClick={() => navigate(-1)}
        className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-cream-200 active:scale-90 transition shrink-0"
        aria-label="返回"
      >
        <ChevronLeft className="w-5 h-5 text-ink-700" />
      </button>
      <div className="flex-1 min-w-0">
        <h1 className="font-serif font-bold text-lg text-ink-900 truncate">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xs text-ink-500 truncate">{subtitle}</p>
        )}
      </div>
      {right}
    </header>
  );
}
