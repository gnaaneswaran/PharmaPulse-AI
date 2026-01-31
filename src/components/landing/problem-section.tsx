import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { XCircle } from 'lucide-react';

const problems = [
  'Manual monitoring across fragmented sources',
  'Static dashboards with delayed updates',
  'High noise, low signal',
  'Late detection of competitor and regulatory moves',
];

export function ProblemSection() {
  return (
    <section id="problems" className="bg-muted/50">
      <div className="container py-24 sm:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Why Pharma Intelligence Fails Today
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Traditional methods are slow, manual, and reactive, causing teams to
            miss critical market shifts.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((problem, index) => (
            <Card key={index} className="shadow-md transition-transform hover:-translate-y-1">
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <XCircle className="h-8 w-8 text-destructive" />
                <CardTitle className="text-lg font-semibold">
                  {problem}
                </CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
