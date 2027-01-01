
import { Building2, ArrowLeft, SearchX } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md text-center">

        <div className="mx-auto flex size-20 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Building2 size={38} strokeWidth={1.5} />
        </div>

        <p className="mt-6 text-sm font-semibold tracking-widest text-primary">
          ERROR 404
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Business Not Found
        </h1>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
          Sorry, we couldn't find the business you're looking for.
          It may have been removed, or the link might be incorrect.
        </p>

        <div className="mt-8 rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center gap-3 text-left">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
              <SearchX size={20} />
            </div>

            <div>
              <p className="text-sm font-semibold text-foreground">
                Looking for a business?
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Check the URL or return to your dashboard.
              </p>
            </div>
          </div>

          <Link
            href="/dashboard"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          If you believe this is a mistake, please contact support.
        </p>
      </div>
    </div>
  );
}
