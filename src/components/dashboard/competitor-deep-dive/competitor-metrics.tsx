import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Rocket, Goal, Scale, Megaphone } from 'lucide-react';

const metrics = [
  {
    icon: Rocket,
    title: 'Product Launches',
    value: '2',
    change: 'Last 12 months',
  },
  {
    icon: Scale,
    title: 'Regulatory Events',
    value: '5',
    change: '3 approvals, 2 rejections',
  },
  {
    icon: Megaphone,
    title: 'Messaging Shifts',
    value: '12',
    change: 'Focus on oncology efficacy',
  },
  {
    icon: Goal,
    title: 'Pipeline Assets',
    value: '8',
    change: '3 in Phase III',
  },
];

export function CompetitorMetrics() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <Card key={metric.title} className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
            <metric.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metric.value}</div>
            <p className="text-xs text-muted-foreground">{metric.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
