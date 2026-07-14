import { NUTRITION_TAG_STYLES } from '@/data/constants';
import { cn } from '@/lib/utils';

export function NutriTag({
  tag,
  className,
}: {
  tag: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'tag',
        NUTRITION_TAG_STYLES[tag] ?? 'bg-cream-200 text-ink-700',
        className,
      )}
    >
      {tag}
    </span>
  );
}
