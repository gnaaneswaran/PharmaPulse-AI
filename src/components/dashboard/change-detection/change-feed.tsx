import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const changeData = [
  {
    type: 'New',
    title: "Rival Corp initiates Phase II trial for Alzheimer's candidate",
    description:
      'A new trial (NCT0...8) was registered, targeting early-onset patients. This is their first entry into this specific indication.',
    time: '2 hours ago',
  },
  {
    type: 'Shift',
    title: 'Acme Pharma changes primary endpoint for heart failure study',
    description:
      'Primary endpoint for study (NCT0...3) shifted from MACE to cardiovascular death, indicating a change in trial strategy or regulatory feedback.',
    time: '8 hours ago',
  },
  {
    type: 'Escalation',
    title:
      "Global Health Inc.'s diabetes drug receives 'Breakthrough Therapy' designation",
    description:
      'The FDA has escalated the status of GHI-205, signaling a potentially significant clinical advantage and a faster path to market.',
    time: '1 day ago',
  },
  {
    type: 'New',
    title: 'New patent filed by YourCo for a novel drug delivery system',
    description:
      'Patent (US-2024...) covers a new micro-needle technology for biologic delivery.',
    time: '2 days ago',
  },
];

const badgeVariant = (
  type: string
): 'default' | 'secondary' | 'destructive' | 'outline' => {
  switch (type) {
    case 'New':
      return 'default';
    case 'Shift':
      return 'secondary';
    case 'Escalation':
      return 'destructive';
    default:
      return 'outline';
  }
};

export function ChangeFeed() {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle>What's Changed: Last 7 Days</CardTitle>
        <CardDescription>
          A chronological feed of significant market events and data shifts.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 pt-4">
        <div className="relative">
          {changeData.map((item, index) => (
            <div
              key={index}
              className="pl-8 pb-8 last:pb-0"
            >
              <div className="absolute left-0 top-1 flex h-full w-6 justify-center">
                <div className="h-full w-px bg-border"></div>
                <div className="absolute h-3 w-3 rounded-full bg-primary border-2 border-background"></div>
              </div>

              <div className="flex items-center gap-4">
                <Badge variant={badgeVariant(item.type)}>{item.type}</Badge>
                <p className="text-sm text-muted-foreground">{item.time}</p>
              </div>
              <h4 className="font-semibold mt-2">{item.title}</h4>
              <p className="text-sm text-muted-foreground mt-1">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
