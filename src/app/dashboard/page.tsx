import AlertGenerator from '@/components/dashboard/alert-generator';

export default function DashboardPage() {
  return (
    <div className="container py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-2 text-center text-4xl font-bold tracking-tight">
          Market Intelligence Dashboard
        </h1>
        <p className="mb-8 text-center text-lg text-muted-foreground">
          Generate a real-time market alert for a topic.
        </p>
        <AlertGenerator />
      </div>
    </div>
  );
}
