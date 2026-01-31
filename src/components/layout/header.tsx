'use client';

import Link from 'next/link';
import { BrainCircuit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <BrainCircuit className="h-6 w-6 text-primary" />
          <span className="font-bold">PharmaPulse AI</span>
        </Link>
        <nav className="flex flex-1 items-center space-x-4">
          <Link
            href="/dashboard"
            className={cn(
              'text-sm font-medium transition-colors hover:text-primary',
              pathname === '/dashboard' ? 'text-primary' : 'text-muted-foreground'
            )}
          >
            Dashboard
          </Link>
        </nav>
        <div className="flex items-center justify-end">
          <Button asChild>
            <Link href="/dashboard">View Dashboard</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
