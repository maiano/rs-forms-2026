import type { HTMLAttributes } from 'react';
import { cn } from '@/shared/lib/cn';

interface FieldErrorProps extends HTMLAttributes<HTMLParagraphElement> {
  message?: string;
}

const base = 'min-h-5 text-sm text-destructive';

export function FieldError({ className, message, children, ...props }: FieldErrorProps) {
  const content = message ?? children;

  return (
    <p className={cn(base, className)} role="alert" {...props}>
      {content ?? null}
    </p>
  );
}
