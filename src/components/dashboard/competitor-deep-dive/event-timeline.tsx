import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const timelineEvents = [
  {
    date: '3 days ago',
    title: 'Announced Phase III results for OncoBoost',
    description: 'Positive top-line data in non-small cell lung cancer.',
    type: 'Clinical',
  },
  {
    date: '2 weeks ago',
    title: 'Presented at JP Morgan Healthcare Conference',
    description: 'CEO highlighted new focus on neurology pipeline.',
    type: 'Strategic',
  },
  {
    date: '1 month ago',
    title: 'FDA Approval for DiabeSure',
    description: 'New oral medication for Type 2 Diabetes approved.',
    type: 'Regulatory',
  },
  {
    date: '2 months ago',
    title: 'Launched new patient support website',
    description: 'Digital campaign targeting patient engagement increased by 25%.',
    type: 'Marketing',
  },
];

export function EventTimeline() {
  return (
    <Card className="shadow-sm h-full">
      <CardHeader>
        <CardTitle>Event Timeline: Rival Corp</CardTitle>
        <CardDescription>
          Key activities over the last 6 months.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative pl-6">
          {timelineEvents.map((event, index) => (
            <div key={index} className="mb-8 flex items-start">
              <div className="absolute left-0 top-1 flex h-full w-6 justify-center">
                <div className="h-full w-px bg-border"></div>
                <div className="absolute h-3 w-3 rounded-full bg-primary border-2 border-background"></div>
              </div>
              <div className="ml-4">
                <div className="flex items-center gap-4">
                  <p className="text-sm text-muted-foreground">{event.date}</p>
                  <Badge variant="outline">{event.type}</Badge>
                </div>
                <h4 className="font-semibold mt-1">{event.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  {event.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
