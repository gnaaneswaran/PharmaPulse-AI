import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Download } from 'lucide-react';

export default function ExecutiveSummaryPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="text-2xl font-bold tracking-tight">
          Executive Summary
        </h2>
        <Button>
          <Download className="mr-2 h-4 w-4" />
          Download as PDF
        </Button>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>What Happened This Period (Last 30 Days)</CardTitle>
            <CardDescription>
              A summary of the most critical market-moving events.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <p>
              The market saw a significant acceleration in the oncology space,
              primarily driven by <strong>Rival Corp's</strong> breakthrough
              therapy designation for their lung cancer drug. This event has a
              high probability of disrupting current market share dynamics
              within 18-24 months.
            </p>
            <p>
              In parallel, <strong>Acme Pharma's</strong> promising Phase II
              data in Alzheimer's represents the most significant clinical
              development in this therapeutic area in the last five years,
              introducing a novel mechanism of action that could redefine
              treatment paradigms.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Why It Matters</CardTitle>
            <CardDescription>
              The strategic implications of these key events for our business.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Oncology Threat:</strong> Rival Corp's shortened
                timeline to market requires an immediate competitive response
                strategy for our own lung cancer asset. We need to accelerate
                our Phase I data readout and prepare counter-messaging focused
                on our differentiated safety profile.
              </li>
              <li>
                <strong>Neuroscience Opportunity:</strong> Acme's success
                validates a new therapeutic target that aligns with our internal
                research capabilities. This could be an opportunity to initiate
                a fast-follower program or explore licensing opportunities in
                this space.
              </li>
              <li>
                <strong>Manufacturing Risk:</strong> The updated EMA guidelines
                for sterile drug production will impact our EU-based facilities.
                A budget of $15M should be allocated for necessary upgrades over
                the next fiscal year to ensure compliance.
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>What to Watch Next</CardTitle>
            <CardDescription>
              Key signals and upcoming catalysts to monitor.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Rival Corp's FDA Meeting (Q3):</strong> Minutes from
                their meeting will indicate the data requirements for a
                potential accelerated approval filing.
              </li>
              <li>
                <strong>KOL Webinars on New Alzheimer's Data:</strong> Monitor
                sentiment and key questions from thought leaders regarding
                Acme's new drug.
              </li>
              <li>
                <strong>Small Biotech M&A Chatter:</strong> Increased activity
                is expected as larger players look to acquire novel MoAs.
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
