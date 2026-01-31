import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bell } from 'lucide-react';

const alertsData = [
  {
    severity: 'High',
    event: 'FDA issues complete response letter for Rival Corp drug',
    time: '2 mins ago',
  },
  {
    severity: 'High',
    event: 'Key patent for blockbuster drug set to expire',
    time: '1 hour ago',
  },
  {
    severity: 'Medium',
    event: 'New manufacturing plant announced by Competitor X in Ireland',
    time: '3 hours ago',
  },
  {
    severity: 'Low',
    event: 'Positive Phase I results for novel immunotherapy',
    time: '5 hours ago',
  },
   {
    severity: 'Low',
    event: 'Social media mentions of off-label use increasing',
    time: '8 hours ago',
  },
];

export function RealTimeAlerts() {
  return (
    <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center gap-2">
        <Bell className="h-5 w-5" />
        <CardTitle>Real-Time Alerts</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {alertsData.map((alert, index) => (
          <div key={index} className="grid gap-1">
            <div className="flex items-center gap-2">
              <Badge
                variant={
                  alert.severity === 'High'
                    ? 'default'
                    : alert.severity === 'Medium'
                    ? 'secondary'
                    : 'outline'
                }
              >
                {alert.severity}
              </Badge>
              <p className="text-xs text-muted-foreground">{alert.time}</p>
            </div>
            <p className="text-sm font-medium">{alert.event}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
