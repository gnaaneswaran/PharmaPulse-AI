import { OverviewMetrics } from '@/components/dashboard/overview-metrics';
import { RankedInsights } from '@/components/dashboard/ranked-insights';
import { RealTimeAlerts } from '@/components/dashboard/real-time-alerts';

export default function DashboardOverviewPage() {
  return (
    <>
      <OverviewMetrics />
      <div className="grid gap-4 md:gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RankedInsights />
        </div>
        <div>
          <RealTimeAlerts />
        </div>
      </div>
    </>
  );
}
