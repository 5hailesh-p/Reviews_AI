
import { MessageSquare, CalendarDays, Star, Sparkles, CheckCircle2, ArrowRight, QrCode, UserRound, } from "lucide-react";
import StatCard from "./compo/ui/StatCard";
import UsageCard from "./compo/ui/UsageCard ";
import QrCard from "./compo/ui/QrCard";
import { getDashboard } from "@/lib/dal";


export default async function DashboardPage() {

  const res = await getDashboard();
  const data = res.data;

  // console.log(data)


  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Monitor your review generation activity.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

        <StatCard
          title="Total Requests"
          value={data.stats.total_requests}
          description="All-time requests"
          icon={MessageSquare}
        />

        <StatCard
          title="This Month"
          value={data.stats.this_month}
          description="Requests this month"
          icon={CalendarDays}
          iconColor="text-blue-500"
        />

        <StatCard
          title="Reviews Selected"
          value={data.stats.reviews_selected}
          description="Reviews selected by users"
          icon={Star}
          iconColor="text-amber-500"
        />

      </div>

      {/* Usage + QR */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-5">

        <div className="space-y-6 xl:col-span-3">
          <UsageCard
            used={data.usage.used}
            limit={data.usage.limit}
          />
        </div>

        <div className="xl:col-span-2">
          {data.business.profile_complete ?

            <QrCard
              qrDataUri={data.qr_code}
              reviewLink={data.review_page_url}
            />
            :
            (

              <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <UserRound size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-foreground">
                      Complete Your Profile
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      You're almost ready! Complete your business profile to unlock your personalized review QR code.
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-primary/15 bg-primary/5 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Sparkles size={16} className="text-primary" />
                    Why complete your profile?
                  </div>

                  <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={16} className="shrink-0 text-primary" />
                      Generate your personalized QR code
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={16} className="shrink-0 text-primary" />
                      Share your Google Review link
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={16} className="shrink-0 text-primary" />
                      Make it easier for customers to leave reviews
                    </li>
                  </ul>
                </div>

                <div className="mt-5 flex flex-col gap-3">
                  <a
                    href="/dashboard/profile"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                  >
                    Complete Your Profile
                    <ArrowRight size={17} />
                  </a>

                  <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                    <QrCode size={15} />
                    QR code generation will be available after profile completion.
                  </div>
                </div>
              </div>
            )
          }

        </div>

      </div>

    </div>
  );
}
