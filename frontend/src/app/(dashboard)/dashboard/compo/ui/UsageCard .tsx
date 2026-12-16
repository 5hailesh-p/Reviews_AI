
interface UsageCardProps {
  used: number;
  limit: number;
  title?: string;
}

export default function UsageCard({
  used,
  limit,
  title = "Monthly Usage",
}: UsageCardProps) {
  const percentage =
    limit > 0
      ? Math.min((used / limit) * 100, 100)
      : 0;

  const remaining = Math.max(limit - used, 0);

  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold text-foreground">
            {title}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Track your review generation usage.
          </p>
        </div>

        <span className="rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
          {Math.round(percentage)}% used
        </span>
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-foreground">
            {used.toLocaleString()} / {limit.toLocaleString()}
          </span>

          <span className="text-muted-foreground">
            {remaining.toLocaleString()} remaining
          </span>
        </div>

        <div
          className="h-2.5 w-full overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-valuenow={Math.round(percentage)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
        <span className="size-2 rounded-full bg-primary" />
        Usage resets according to your billing cycle.
      </div>
    </div>
  );
}
