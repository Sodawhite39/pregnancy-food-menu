import { NavLink } from 'react-router-dom';
import { Home, BookOpen, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

const items = [
  { to: '/', label: '首页', icon: Home },
  { to: '/dishes', label: '菜品库', icon: BookOpen },
  { to: '/settings', label: '设置', icon: Settings },
];

export function BottomNav() {
  return (
    <nav className="sticky bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-cream-200 safe-bottom z-30">
      <div className="flex">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              cn(
                'flex-1 flex flex-col items-center gap-0.5 py-2.5 text-xs transition',
                isActive ? 'text-terracotta-500' : 'text-ink-500',
              )
            }
          >
            <Icon className="w-5 h-5" />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
