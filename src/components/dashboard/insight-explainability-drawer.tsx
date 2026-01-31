import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Lightbulb } from 'lucide-react';

interface Insight {
  title: string;
  summary: string;
  impact: string;
  novelty: number;
  confidence: number;
}

interface InsightExplainabilityDrawerProps {
  insight: Insight | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function InsightExplainabilityDrawer({
  insight,
  open,
  onOpenChange,
}: InsightExplainabilityDrawerProps) {
  if (!insight) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md">
        <SheetHeader className="text-left">
          <SheetTitle>Insight Explainability</SheetTitle>
          <SheetDescription>
            How our AI detected and ranked this insight.
          </SheetDescription>
        </SheetHeader>
        <Separator className="my-4" />
        <div className="space-y-6 text-sm">
          <div>
            <h4 className="font-semibold mb-2">Original Insight</h4>
            <p className="font-medium text-primary">{insight.title}</p>
            <p className="text-muted-foreground mt-1">{insight.summary}</p>
          </div>
          <Separator />
          <div>
            <h4 className="font-semibold mb-2">Detection Source & Change</h4>
            <p>
              This event was detected by analyzing press releases from Acme Pharma, cross-referenced with clinical trial registry updates.
            </p>
            <p className='mt-2'>
              <span className='font-semibold'>What changed:</span> The trial status shifted from "Recruiting" to "Active, not recruiting" and top-line results were published, indicating a significant milestone.
            </p>
          </div>
          <Separator />

          <div>
            <h4 className="font-semibold mb-3">Ranking Breakdown</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-medium">Impact</span>
                <Badge variant={insight.impact === 'High' ? 'default' : 'secondary'}>{insight.impact}</Badge>
              </div>
              <p className="text-xs text-muted-foreground -mt-2">
                A new Alzheimer's drug with positive data is a potential blockbuster and market-shaping event.
              </p>

              <div className="flex justify-between items-center">
                <span className="font-medium">Novelty</span>
                <span className='font-semibold'>{insight.novelty}%</span>
              </div>
              <p className="text-xs text-muted-foreground -mt-2">
                The mechanism of action is new and unexpected from this competitor based on past activity.
              </p>

              <div className="flex justify-between items-center">
                <span className="font-medium">Relevance</span>
                <span className='font-semibold'>95%</span>
              </div>
               <p className="text-xs text-muted-foreground -mt-2">
                Directly relevant to your company's own Alzheimer's program in Phase I.
              </p>
            </div>
          </div>
           <Separator />
           <div>
             <h4 className="font-semibold mb-2">Confidence Score: {insight.confidence}%</h4>
             <p className="text-xs text-muted-foreground">
                Confidence is high due to corroboration across multiple high-authority sources (NEJM publication, official company press release).
             </p>
           </div>
           {insight.impact === 'High' && (
             <>
              <Separator />
              <div className="rounded-lg border bg-accent/50 p-4">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="h-5 w-5 mt-0.5 text-accent-foreground flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold mb-1 text-accent-foreground">Why This Matters</h4>
                      <div className="space-y-2 text-xs">
                        <p>
                          <span className="font-semibold">Market Overlap:</span> This event directly impacts our strategic focus in Alzheimer's disease, where our own candidate is in Phase I development.
                        </p>
                        <p>
                          <span className="font-semibold">Strategic Risk:</span> Acme Pharma's progress could set a new efficacy benchmark, potentially raising the bar for our own clinical program and future market entry.
                        </p>
                         <p>
                          <span className="font-semibold">Suggested Action:</span> Convene a strategy session with R&D and commercial leads to assess the impact on our development timeline and target product profile.
                        </p>
                      </div>
                    </div>
                  </div>
              </div>
            </>
           )}
        </div>
        <SheetFooter className="mt-6">
            <p className="text-xs text-muted-foreground text-center w-full">
                AI analysis as of {new Date().toLocaleDateString()}.
            </p>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
