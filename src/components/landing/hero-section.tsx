import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="bg-background">
      <div className="container py-24 text-center sm:py-32">
        <h1 className="text-4xl font-extrabold tracking-tighter text-primary sm:text-6xl lg:text-7xl">
          PharmaPulse AI
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground sm:text-xl">
          Always-On Market Intelligence Agent for Pharma
        </p>
        <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
          An AI system that continuously tracks pharma launches, regulatory
          updates, and messaging shifts, converting public market signals into
          ranked, decision-ready competitive intelligence.
        </p>
        <div className="mt-8">
          <Button size="lg" asChild>
            <Link href="/dashboard">👉 View Dashboard</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
