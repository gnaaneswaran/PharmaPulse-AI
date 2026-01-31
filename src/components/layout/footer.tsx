'use client';
import { usePathname } from 'next/navigation';

export function Footer() {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith('/dashboard');

  return (
    <footer className={isDashboard ? 'bg-muted/30' : 'border-t'}>
      <div className="container flex h-16 items-center justify-center">
        <p className="text-center text-sm text-muted-foreground">
          {isDashboard
            ? 'Generated using public data sources only'
            : 'Built using public data · AI-assisted analysis · Hackathon prototype'}
        </p>
      </div>
    </footer>
  );
}
