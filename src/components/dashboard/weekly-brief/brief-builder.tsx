import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Download } from 'lucide-react';

export function BriefBuilder() {
  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="flex-1 space-y-6">
        <Card className="bg-background">
          <CardContent className="p-8">
            <div className="space-y-8">
              {/* Header */}
              <div className="text-center">
                <h1 className="text-3xl font-bold">
                  Weekly Competitive Intelligence Brief
                </h1>
                <p className="text-muted-foreground">
                  {new Date().toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>

              <Separator />

              {/* Top Insights */}
              <div>
                <h2 className="text-xl font-semibold">
                  1. Top Insights of the Week
                </h2>
                <div className="mt-4 space-y-4 text-sm">
                  <p className="font-medium">
                    Rival Corp's FDA Fast Track in Oncology
                  </p>
                  <p className="text-muted-foreground">
                    Rival Corp received breakthrough therapy designation for their
                    lung cancer treatment, potentially shortening time-to-market
                    by up to 12 months. This directly threatens our market
                    position for our own candidate.
                  </p>
                  <p className="font-medium mt-4">
                    Acme Pharma's Alzheimer's Breakthrough
                  </p>
                  <p className="text-muted-foreground">
                    The trial data indicates a significant reduction in amyloid
                    plaques. The mechanism of action is novel and could
                    represent a paradigm shift.
                  </p>
                </div>
              </div>

              <Separator />

              {/* Strategic Implications */}
              <div>
                <h2 className="text-xl font-semibold">
                  2. Strategic Implications & Recommendations
                </h2>
                <Textarea
                  className="mt-4 h-48"
                  defaultValue={`Based on this week's events, we recommend the following actions:
1.  **Accelerate Competitive Response:** Form a cross-functional team to war-game scenarios against Rival Corp's potential launch timeline.
2.  **Evaluate Neuroscience Strategy:** Task the R&D leadership with a formal assessment of the new Alzheimer's target validated by Acme.
3.  **Monitor KOL Sentiment:** Increase social listening and monitoring of top oncologists' reactions to the Rival Corp news.`}
                />
              </div>

              <Separator />

              {/* What to Watch */}
              <div>
                <h2 className="text-xl font-semibold">
                  3. Key Signals to Watch Next Week
                </h2>
                <Textarea
                  className="mt-4 h-32"
                  defaultValue={`*   Any official press release from Rival Corp on their regulatory strategy.
*   Discussions at the upcoming European Society for Medical Oncology (ESMO) virtual meeting.
*   New job postings from Acme Pharma in their clinical development team for neurology.`}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="w-full lg:w-[300px] flex-shrink-0">
        <Card className="sticky top-20">
          <CardContent className="p-6 space-y-4">
            <h3 className="font-semibold">Brief Builder</h3>
            <p className="text-sm text-muted-foreground">
              Customize the sections below and export your final report.
            </p>
            <Button className="w-full">
              <Download className="mr-2 h-4 w-4" />
              Export to PDF
            </Button>
            <Button variant="outline" className="w-full">
              Save Draft
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
