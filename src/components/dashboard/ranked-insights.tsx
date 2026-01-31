'use client';
import { useState } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { InsightExplainabilityDrawer } from './insight-explainability-drawer';
import { ArrowRight } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const insightsData = [
  {
    title: "Acme Pharma's new Alzheimer's drug shows promise in Phase II",
    summary:
      'The trial data, published in NEJM, indicates a significant reduction in amyloid plaques, positioning it as a potential market disruptor.',
    impact: 'High',
    novelty: 92,
    confidence: 98,
  },
  {
    title: "FDA fast-tracks competitor's oncology therapy",
    summary:
      'Rival Corp received breakthrough therapy designation for their lung cancer treatment, potentially shortening time-to-market by up to 12 months.',
    impact: 'High',
    novelty: 85,
    confidence: 99,
  },
  {
    title: 'Shift in KOL sentiment for diabetes treatment',
    summary:
      'Social media and forum analysis reveals a growing preference among Key Opinion Leaders for a new GLP-1 agonist over traditional metformin.',
    impact: 'Medium',
    novelty: 78,
    confidence: 89,
  },
  {
    title: 'European Medicines Agency updates manufacturing guidelines',
    summary:
      'New requirements for sterile drug production (Annex 1) will require significant investment in facility upgrades across the industry.',
    impact: 'Medium',
    novelty: 65,
    confidence: 95,
  },
];

type Insight = (typeof insightsData)[0];

const getConfidenceColor = (confidence: number) => {
  if (confidence > 95) return 'hsl(var(--primary))';
  if (confidence > 85) return 'hsl(var(--chart-2))';
  return 'hsl(var(--chart-4))';
};

export function RankedInsights() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedInsight, setSelectedInsight] = useState<Insight | null>(null);

  const handleExplainClick = (insight: Insight) => {
    setSelectedInsight(insight);
    setIsDrawerOpen(true);
  };

  return (
    <>
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Ranked Insights</CardTitle>
          <CardDescription>
            Prioritized market events based on impact, novelty, and relevance.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {insightsData.map((insight, index) => (
            <div key={index} className="grid gap-2">
              <h3 className="font-semibold">{insight.title}</h3>
              <p className="text-sm text-muted-foreground">{insight.summary}</p>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <Badge variant={insight.impact === 'High' ? 'default' : 'secondary'}>
                  {insight.impact} Impact
                </Badge>
                <div className="text-muted-foreground">
                  Novelty: <span className="font-semibold text-foreground">{insight.novelty}%</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span>Confidence:</span>
                  <Progress
                    value={insight.confidence}
                    className="w-20 h-2"
                    style={
                      {
                        '--progress-indicator-color': getConfidenceColor(
                          insight.confidence
                        ),
                      } as React.CSSProperties
                    }
                  />
                  <span className="font-semibold text-foreground">{insight.confidence}%</span>
                </div>
                <Button
                  variant="link"
                  className="p-0 h-auto text-sm"
                  onClick={() => handleExplainClick(insight)}
                >
                  Explain Insight
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
      <InsightExplainabilityDrawer
        insight={selectedInsight}
        open={isDrawerOpen}
        onOpenChange={setIsDrawerOpen}
      />
    </>
  );
}
