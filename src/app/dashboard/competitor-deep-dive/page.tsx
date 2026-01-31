import { CompetitorSelector } from '@/components/dashboard/competitor-deep-dive/competitor-selector';
import { CompetitorMetrics } from '@/components/dashboard/competitor-deep-dive/competitor-metrics';
import { EventTimeline } from '@/components/dashboard/competitor-deep-dive/event-timeline';
import { StrategicSummary } from '@/components/dashboard/competitor-deep-dive/strategic-summary';

export default function CompetitorDeepDivePage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="text-2xl font-bold tracking-tight">
          Competitor Deep-Dive
        </h2>
        <CompetitorSelector />
      </div>

      <CompetitorMetrics />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <EventTimeline />
        </div>
        <div className="lg:col-span-1">
          <StrategicSummary />
        </div>
      </div>
    </div>
  );
}
