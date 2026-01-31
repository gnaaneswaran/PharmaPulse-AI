import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import {
  LayoutDashboard,
  Users,
  GitCompareArrows,
  Clock,
  Radar,
  FileText,
} from 'lucide-react';

const features = [
  {
    icon: <LayoutDashboard className="h-8 w-8" />,
    title: 'Market Intelligence Dashboard',
  },
  {
    icon: <Users className="h-8 w-8" />,
    title: 'Competitor Deep-Dive',
  },
  {
    icon: <GitCompareArrows className="h-8 w-8" />,
    title: 'Brand vs Competitor Comparison',
  },
  {
    icon: <Clock className="h-8 w-8" />,
    title: 'Change Detection',
  },
  {
    icon: <Radar className="h-8 w-8" />,
    title: 'Early Signal Radar',
  },
  {
    icon: <FileText className="h-8 w-8" />,
    title: 'Executive & Weekly Briefs',
  },
];

export function FeaturePreviewSection() {
  return (
    <section id="features" className="bg-muted/50">
      <div className="container py-24 sm:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            What You Can Explore
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A suite of tools designed for strategic pharma intelligence.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="shadow-md transition-transform hover:-translate-y-1"
            >
              <CardHeader className="flex flex-col items-center text-center gap-4">
                <div className="text-primary">{feature.icon}</div>
                <CardTitle className="text-lg font-semibold">
                  {feature.title}
                </CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
