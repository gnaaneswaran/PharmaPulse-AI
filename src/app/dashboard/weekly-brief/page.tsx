import { BriefBuilder } from '@/components/dashboard/weekly-brief/brief-builder';

export default function WeeklyBriefPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">
        Weekly Intelligence Brief Builder
      </h2>
      <BriefBuilder />
    </div>
  );
}
