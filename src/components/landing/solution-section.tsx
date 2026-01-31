import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { CheckCircle2, Bot, Scan, FileText, Scale } from 'lucide-react';

const solutions = [
  {
    icon: <Scan className="h-8 w-8 text-primary" />,
    title: 'Continuous, always-on monitoring',
    description: 'Our AI agents scan thousands of sources 24/7.',
  },
  {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: 'Event-level change detection',
    description: 'Identifies specific market events, not just noise.',
  },
  {
    icon: <Scale className="h-8 w-8 text-primary" />,
    title: 'Impact × Novelty × Relevance scoring',
    description: 'Proprietary algorithm ranks events by importance.',
  },
  {
    icon: <FileText className="h-8 w-8 text-primary" />,
    title: 'Ranked insights and real-time alerts',
    description: 'Delivers decision-ready intelligence, instantly.',
  },
];

export function SolutionSection() {
  return (
    <section id="solutions" className="bg-background">
      <div className="container py-24 sm:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            How PharmaPulse AI Solves This
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We replace manual effort and data overload with automated, ranked
            intelligence.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((solution, index) => (
            <Card
              key={index}
              className="bg-muted/20 shadow-md transition-transform hover:-translate-y-1"
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  {solution.icon}
                  <CheckCircle2 className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="mt-4 text-lg font-semibold">
                  {solution.title}
                </CardTitle>
                <CardDescription>{solution.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
