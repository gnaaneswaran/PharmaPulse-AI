import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { TrendingUp, Zap, Landmark, MessageCircle } from 'lucide-react';

const metrics = [
  {
    icon: TrendingUp,
    title: 'Signals Detected',
    value: '1,204',
    change: '+15.2% vs last month',
  },
  {
    icon: Zap,
    title: 'High-Impact Events',
    value: '89',
    change: '+3.4% vs last month',
  },
  {
    icon: Landmark,
    title: 'Regulatory Updates',
    value: '32',
    change: '-5.1% vs last month',
  },
  {
    icon: MessageCircle,
    title: 'Messaging Shifts',
    value: '157',
    change: '+8.9% vs last month',
  },
];

export function OverviewMetrics() {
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
