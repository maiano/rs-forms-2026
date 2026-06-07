import type { ProfileSubmission } from '@/entities/submission/model/submission.store';
import { cn } from '@/shared/lib/cn';

interface SubmissionCardProps {
  submission: ProfileSubmission;
  isNew?: boolean;
}

function formatSubmissionDate(timestamp: number) {
  return new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(timestamp);
}

export function SubmissionCard({ submission, isNew = false }: SubmissionCardProps) {
  return (
    <article
      data-new={isNew || undefined}
      className={cn(
        'rounded-3xl border border-border bg-card p-5 shadow-sm transition-colors',
        isNew &&
          'submission-card-new border-primary bg-[color-mix(in_oklch,var(--card)_82%,var(--primary)_18%)]'
      )}
    >
      <div className="mb-4 flex items-start gap-4">
        <img
          src={submission.imageBase64}
          alt={`${submission.name} profile`}
          className="h-20 w-20 rounded-2xl object-cover ring-1 ring-border"
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-foreground">{submission.name}</h3>
              <p className="text-sm text-muted-foreground">{submission.email}</p>
            </div>

            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
              {submission.source}
            </span>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <p className="text-xs text-muted-foreground">
              Submitted {formatSubmissionDate(submission.createdAt)}
            </p>
            {isNew ? (
              <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[11px] font-medium text-primary">
                Just added
              </span>
            ) : null}
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-2xl bg-secondary p-3">
          <dt className="text-muted-foreground">Age</dt>
          <dd className="mt-1 font-medium text-foreground">{submission.age}</dd>
        </div>

        <div className="rounded-2xl bg-secondary p-3">
          <dt className="text-muted-foreground">Gender</dt>
          <dd className="mt-1 font-medium capitalize text-foreground">{submission.gender}</dd>
        </div>

        <div className="rounded-2xl bg-secondary p-3">
          <dt className="text-muted-foreground">Country</dt>
          <dd className="mt-1 font-medium text-foreground">{submission.country}</dd>
        </div>

        <div className="rounded-2xl bg-secondary p-3">
          <dt className="text-muted-foreground">Image</dt>
          <dd className="mt-1 font-medium text-foreground">{submission.imageName}</dd>
        </div>
      </dl>
    </article>
  );
}
