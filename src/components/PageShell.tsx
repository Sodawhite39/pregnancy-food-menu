import type { ReactNode } from 'react';
import { BottomNav } from './BottomNav';

export function PageShell({
  children,
  nav = true,
}: {
  children: ReactNode;
  nav?: boolean;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <div className={nav ? 'flex-1 pb-20' : 'flex-1'}>{children}</div>
      {nav && <BottomNav />}
    </div>
  );
}
