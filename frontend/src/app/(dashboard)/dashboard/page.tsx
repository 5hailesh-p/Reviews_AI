
import { MessageSquare, CalendarDays, Star, } from "lucide-react";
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
          <QrCard
            qrDataUri={data.qr_code}
            reviewLink={data.review_page_url}
          />
        </div>

      </div>

    </div>
  );
}
