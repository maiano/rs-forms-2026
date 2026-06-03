import { useSubmissionStore } from '@/entities/submission/model/submission.store';
import { SubmissionCard } from './submission-card';

export function SubmissionsList() {
  const submissions = useSubmissionStore((state) => state.submissions);
  const latestSubmissionId = useSubmissionStore((state) => state.latestSubmissionId);

  if (submissions.length === 0) {
    return (
      <section aria-labelledby="submissions-heading" className="rounded-3xl border border-dashed border-border bg-card/60 p-8 text-center shadow-sm">
        <h2 id="submissions-heading" className="text-2xl font-heading text-foreground">
          Submitted profiles
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Successful submissions will appear here as cards after the forms are connected.
        </p>
      </section>
    );
  }

  return (
    <section aria-labelledby="submissions-heading" className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 id="submissions-heading" className="text-2xl font-heading text-foreground">
            Submitted profiles
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Every successful submission is stored in history and displayed here.
          </p>
        </div>

        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
          {submissions.length} total
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {submissions.map((submission) => (
          <SubmissionCard
            key={submission.id}
            submission={submission}
            isNew={submission.id === latestSubmissionId}
          />
        ))}
      </div>
    </section>
  );
}
