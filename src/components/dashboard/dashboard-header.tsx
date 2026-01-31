'use client';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { TimeFilterDropdown } from './time-filter-dropdown';

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="flex w-full items-center justify-between">
        <h1 className="text-xl font-semibold md:text-2xl">
          Market Intelligence Dashboard
        </h1>
        <div className="ml-auto">
          <TimeFilterDropdown />
        </div>
      </div>
    </header>
  );
}
