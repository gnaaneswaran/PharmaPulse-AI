import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

const eventTypes = [
  'Regulatory',
  'Clinical',
  'Marketing',
  'M&A',
  'Patents',
];
const timePeriods = [
  'Jan 2024',
  'Feb 2024',
  'Mar 2024',
  'Apr 2024',
  'May 2024',
  'Jun 2024',
];

const heatmapData = [
  // Jan
  [5, 8, 2, 1, 4],
  // Feb
  [7, 10, 3, 0, 6],
  // Mar
  [12, 15, 5, 2, 8],
  // Apr
  [6, 9, 4, 1, 5],
  // May
  [8, 11, 6, 3, 7],
  // Jun
  [10, 14, 7, 1, 9],
];

const getActivityColor = (value: number) => {
  if (value === 0) return 'bg-muted/20';
  if (value < 4) return 'bg-primary/20';
  if (value < 8) return 'bg-primary/40';
  if (value < 12) return 'bg-primary/60';
  return 'bg-primary/80';
};

export default function MarketActivityHeatmapPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">
        Market Activity Heatmap
      </h2>
      <Card>
        <CardHeader>
          <CardTitle>Activity Volume by Event Type</CardTitle>
          <CardDescription>
            Color intensity indicates the volume of detected signals and
            events.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <TooltipProvider>
            <div className="grid gap-1">
              {/* Header Row */}
              <div className="grid grid-cols-6 font-medium text-xs text-muted-foreground">
                <div />
                {eventTypes.map((type) => (
                  <div key={type} className="text-center">
                    {type}
                  </div>
                ))}
              </div>
              {/* Data Rows */}
              {timePeriods.map((period, rowIndex) => (
                <div
                  key={period}
                  className="grid grid-cols-6 items-center"
                >
                  <div className="font-medium text-xs text-muted-foreground pr-2 text-right">
                    {period}
                  </div>
                  {heatmapData[rowIndex].map((value, colIndex) => (
                    <Tooltip key={colIndex}>
                      <TooltipTrigger asChild>
                        <div className="flex justify-center p-0.5">
                          <div
                            className={cn(
                              'h-8 w-full rounded-sm',
                              getActivityColor(value)
                            )}
                          />
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>
                          {value} events in {eventTypes[colIndex]} for {period}
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </div>
              ))}
            </div>
            <div className="flex justify-end items-center gap-4 mt-4 text-xs text-muted-foreground">
                <span>Less active</span>
                <div className="flex">
                    <div className="h-4 w-4 rounded-sm bg-primary/20"></div>
                    <div className="h-4 w-4 rounded-sm bg-primary/40"></div>
                    <div className="h-4 w-4 rounded-sm bg-primary/60"></div>
                    <div className="h-4 w-4 rounded-sm bg-primary/80"></div>
                </div>
                <span>More active</span>
            </div>
          </TooltipProvider>
        </CardContent>
      </Card>
    </div>
  );
}