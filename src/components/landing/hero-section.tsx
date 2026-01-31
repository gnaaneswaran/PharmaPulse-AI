import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 grid grid-cols-2 -space-x-52 opacity-5"
      >
        <div className="h-56 bg-gradient-to-br from-[#4F46E5] to-[#14B8A6] blur-[106px]"></div>
        <div className="h-32 bg-gradient-to-r from-[#14B8A6] to-[#6366F1] blur-[106px]"></div>
      </div>
      <div className="container relative py-24 text-center sm:py-32">
        <h1 className="bg-gradient-to-r from-[#4F46E5] to-[#6366F1] bg-clip-text text-5xl font-extrabold tracking-tighter text-transparent sm:text-7xl lg:text-8xl">
          PharmaPulse AI
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-xl tracking-wide text-[#1E293B] sm:text-2xl">
          Always-On Market Intelligence Agent for Pharma
        </p>
        <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-[#475569]">
          An AI system that continuously tracks pharma launches, regulatory
          updates, and messaging shifts, converting public market signals into
          ranked, decision-ready competitive intelligence.
        </p>
        <div className="mt-10">
          <Button
            size="lg"
            className="bg-gradient-to-r from-[#4F46E5] to-[#6366F1] text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:shadow-xl"
            asChild
          >
            <Link href="/dashboard">👉 View Dashboard</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
