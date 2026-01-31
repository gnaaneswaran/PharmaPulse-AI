import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const comparisonData = [
  {
    metric: 'Launch Activity (YTD)',
    brandValue: '1 Major Launch',
    competitorValue: '2 Major Launches',
    delta: 'advantage-competitor',
  },
  {
    metric: 'Regulatory Progress',
    brandValue: '1 Phase III Start',
    competitorValue: '1 FDA Approval',
    delta: 'advantage-competitor',
  },
  {
    metric: 'Primary Messaging Focus',
    brandValue: 'Patient Affordability',
    competitorValue: 'Clinical Superiority',
    delta: 'neutral',
  },
  {
    metric: 'Digital Ad Spend (Q-o-Q)',
    brandValue: '+15%',
    competitorValue: '+8%',
    delta: 'advantage-brand',
  },
  {
    metric: 'KOL Mentions (Last 30d)',
    brandValue: '452',
    competitorValue: '380',
    delta: 'advantage-brand',
  },
];

const DeltaIcon = ({ delta }: { delta: string }) => {
  switch (delta) {
    case 'advantage-brand':
      return <TrendingUp className="h-5 w-5 text-green-600" />;
    case 'advantage-competitor':
      return <TrendingDown className="h-5 w-5 text-red-600" />;
    default:
      return <Minus className="h-5 w-5 text-muted-foreground" />;
  }
};
const deltaBgColor = (delta: string) => {
  switch (delta) {
    case 'advantage-brand':
      return 'bg-green-100/50 dark:bg-green-900/20';
    case 'advantage-competitor':
      return 'bg-red-100/50 dark:bg-red-900/20';
    default:
      return 'bg-muted/30';
  }
}


export function ComparisonView() {
  return (
    <Card className="shadow-sm">
      <CardHeader className="grid grid-cols-3 items-center gap-4">
        <CardTitle className="text-base text-muted-foreground">Metric</CardTitle>
        <CardTitle className="text-base">Your Brand (PharmaPulse)</CardTitle>
        <CardTitle className="text-base">Rival Corp</CardTitle>
      </CardHeader>
      <Separator />
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {comparisonData.map((item, index) => (
            <div key={index} className={`grid grid-cols-3 items-center gap-4 p-4 transition-colors ${deltaBgColor(item.delta)}`}>
              <div className="flex items-center gap-2 font-medium">
                <DeltaIcon delta={item.delta} />
                <span>{item.metric}</span>
              </div>
              <div className="text-foreground">{item.brandValue}</div>
              <div className="text-foreground">{item.competitorValue}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
