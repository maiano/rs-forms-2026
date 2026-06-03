import { cn } from '@/shared/lib/cn';
import type { PasswordStrength } from '@/shared/lib/validation/password-strength';

interface PasswordStrengthIndicatorProps {
  strength: PasswordStrength;
}

interface PasswordCheck {
  key: keyof PasswordStrength;
  label: string;
}

const PASSWORD_CHECKS: PasswordCheck[] = [
  { key: 'hasNumber', label: '1 number' },
  { key: 'hasUppercase', label: '1 uppercase' },
  { key: 'hasLowercase', label: '1 lowercase' },
  { key: 'hasSpecial', label: '1 special character' },
];

export function PasswordStrengthIndicator({ strength }: PasswordStrengthIndicatorProps) {
  return (
    <div className="space-y-2 rounded-2xl bg-secondary p-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-secondary-foreground">Password checks</p>
        <span className="text-xs text-muted-foreground">{strength.passedChecksCount}/4</span>
      </div>

      <ul className="grid gap-1.5 text-sm">
        {PASSWORD_CHECKS.map((check) => (
          <li key={check.key} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className={cn(
                'h-2.5 w-2.5 rounded-full bg-border',
                strength[check.key] && 'bg-primary'
              )}
            />
            <span className={cn(!strength[check.key] && 'text-muted-foreground')}>
              {check.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
