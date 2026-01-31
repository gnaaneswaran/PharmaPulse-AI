import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { BellRing, Mail, MessageSquare } from 'lucide-react';

export default function AlertRulesPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">
          Alert Rules Configuration
        </h2>
        <Button>Save Changes</Button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Alert Thresholds</CardTitle>
              <CardDescription>
                Only receive alerts for events that meet these minimum scores.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-2">
              <div className="space-y-2">
                <Label>Minimum Impact Score: High</Label>
                <Slider defaultValue={[80]} max={100} step={1} />
              </div>
              <div className="space-y-2">
                <Label>Minimum Novelty Score: 75%</Label>
                <Slider defaultValue={[75]} max={100} step={1} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Event Types</CardTitle>
              <CardDescription>
                Choose which types of events you want to be alerted about.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {[
                'Regulatory',
                'Clinical Trials',
                'Competitor Moves',
                'Market Trends',
                'KOL Mentions',
                'Patent Filings',
              ].map((item) => (
                <div key={item} className="flex items-center space-x-2">
                  <Checkbox id={item} defaultChecked />
                  <Label htmlFor={item}>{item}</Label>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Delivery Preferences</CardTitle>
              <CardDescription>
                How and when you want to receive your alerts.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <Label htmlFor="real-time-switch">Real-time Alerts</Label>
                  <p className="text-xs text-muted-foreground">
                    Get notified instantly as high-impact events happen.
                  </p>
                </div>
                <Switch id="real-time-switch" defaultChecked />
              </div>
              <div className="flex items-center justify-between rounded-lg border p-4">
                 <div>
                  <Label htmlFor="digest-switch">Daily Digest</Label>
                  <p className="text-xs text-muted-foreground">
                    A summary of all events delivered once a day.
                  </p>
                </div>
                <Switch id="digest-switch" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle>Notification Preview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border p-4 space-y-2 shadow-sm">
                <div className="flex items-center gap-2">
                  <BellRing className="h-5 w-5 text-primary" />
                  <p className="font-semibold">PharmaPulse AI Alert</p>
                </div>
                <p className="text-sm font-medium">
                  FDA issues complete response letter for Rival Corp drug
                </p>
                <p className="text-xs text-muted-foreground">
                  Impact: High | Novelty: 88%
                </p>
              </div>
               <div className="text-sm text-muted-foreground">
                  This is how a real-time notification will appear.
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}