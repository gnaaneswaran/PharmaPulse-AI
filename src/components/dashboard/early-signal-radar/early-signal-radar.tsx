'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';

const chartData = [
  { novelty: 95, impact: 80, signal: 'New MoA in preclinical data' },
  { novelty: 88, impact: 65, signal: 'Unusual KOL chatter on new target' },
  { novelty: 82, impact: 40, signal: 'Single-center trial in rare disease' },
  {
    novelty: 75,
    impact: 55,
    signal: 'Competitor hiring in new therapeutic area',
  },
  {
    novelty: 68,
    impact: 30,
    signal: 'Abstract submission for minor conference',
  },
  { novelty: 91, impact: 75, signal: 'New patent filing from an academic lab' },
];

const chartConfig = {
  impact: {
    label: 'Potential Impact',
  },
  novelty: {
    label: 'Novelty Score',
  },
};

export function EarlySignalRadar() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Impact vs. Novelty Scatter Plot</CardTitle>
        <CardDescription>
          Low-volume signals with high potential for future market disruption.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[400px] w-full">
          <ScatterChart
            margin={{
              top: 20,
              right: 20,
              bottom: 20,
              left: 20,
            }}
          >
            <CartesianGrid />
            <XAxis
              dataKey="novelty"
              type="number"
              name="Novelty"
              unit="%"
              label={{
                value: 'Novelty Score',
                position: 'insideBottom',
                offset: -10,
              }}
            />
            <YAxis
              dataKey="impact"
              type="number"
              name="Impact"
              unit="%"
              label={{
                value: 'Potential Impact',
                angle: -90,
                position: 'insideLeft',
              }}
            />
            <Tooltip
              cursor={{ strokeDasharray: '3 3' }}
              content={
                <ChartTooltipContent
                  hideLabel
                  formatter={(value, name, props) => (
                    <div>
                      <p className="font-bold">{props.payload.signal}</p>
                      <p>Novelty: {props.payload.novelty}%</p>
                      <p>Impact: {props.payload.impact}%</p>
                    </div>
                  )}
                />
              }
            />
            <Scatter
              name="Early Signals"
              data={chartData}
              fill="hsl(var(--primary))"
            />
          </ScatterChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
