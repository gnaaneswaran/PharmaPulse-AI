import { ComparisonView } from '@/components/dashboard/brand-comparison/comparison-view';
import { CompetitorSelector } from '@/components/dashboard/brand-comparison/competitor-selector';

export default function BrandComparisonPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="text-2xl font-bold tracking-tight">
          Brand vs. Competitor Comparison
        </h2>
        <CompetitorSelector />
      </div>
      <ComparisonView />
    </div>
  );
}
