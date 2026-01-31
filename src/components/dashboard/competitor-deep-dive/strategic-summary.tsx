import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Bot } from 'lucide-react';

export function StrategicSummary() {
  return (
    <Card className="shadow-sm bg-accent/50 h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-accent-foreground" />
          <CardTitle>AI-Generated Strategic Summary</CardTitle>
        </div>
        <CardDescription>
          Auto-generated assessment of Rival Corp's strategy.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <p>
          Rival Corp is aggressively expanding its oncology portfolio, evidenced by the recent positive Phase III data for <strong>OncoBoost</strong> and fast-tracked regulatory events. Their strategic messaging has pivoted to emphasize clinical superiority in crowded markets.
        </p>
        <p>
          While their new diabetes drug <strong>DiabeSure</strong> has gained approval, marketing efforts appear to be lagging behind clinical development, presenting a potential window of opportunity.
        </p>
        <p className='font-semibold'>
          Key takeaway: Monitor OncoBoost's final approval status and prepare counter-messaging for its launch.
        </p>
      </CardContent>
    </Card>
  );
}
