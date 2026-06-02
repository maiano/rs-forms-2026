import type { LabelHTMLAttributes } from 'react';
import { cn } from '@/shared/lib/cn';

type LabelProps = LabelHTMLAttributes<HTMLLabelElement>;

const base = 'text-sm font-medium text-foreground';

export function Label({ className, ...props }: LabelProps) {
  return <label className={cn(base, className)} {...props} />;
}
