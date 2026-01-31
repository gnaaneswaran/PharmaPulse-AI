import { ChangeFeed } from '@/components/dashboard/change-detection/change-feed';

export default function ChangeDetectionPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="text-2xl font-bold tracking-tight">
          Change Detection Feed
        </h2>
      </div>
      <ChangeFeed />
    </div>
  );
}
