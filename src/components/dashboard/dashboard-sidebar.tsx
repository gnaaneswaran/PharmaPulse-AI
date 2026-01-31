'use client';
import Link from 'next/link';
import {
  BrainCircuit,
  LayoutGrid,
  Users,
  Clock,
  Radar,
  FileText,
  GitCompareArrows,
  ClipboardList,
  Activity,
  BellRing,
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { usePathname } from 'next/navigation';

const menuItems = [
  { href: '/dashboard', label: 'Overview', icon: LayoutGrid },
  {
    href: '/dashboard/competitor-deep-dive',
    label: 'Competitor Deep-Dive',
    icon: Users,
  },
  {
    href: '/dashboard/brand-comparison',
    label: 'Brand Comparison',
    icon: GitCompareArrows,
  },
  {
    href: '/dashboard/change-detection',
    label: 'Change Detection',
    icon: Clock,
  },
  {
    href: '/dashboard/early-signal-radar',
    label: 'Early Signal Radar',
    icon: Radar,
  },
  {
    href: '/dashboard/market-activity-heatmap',
    label: 'Activity Heatmap',
    icon: Activity,
  },
  {
    href: '/dashboard/alert-rules',
    label: 'Alert Rules',
    icon: BellRing,
  },
  {
    href: '/dashboard/executive-summary',
    label: 'Executive Summary',
    icon: FileText,
  },
  {
    href: '/dashboard/weekly-brief',
    label: 'Weekly Brief Builder',
    icon: ClipboardList,
  },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <Link
          href="/dashboard"
          className="flex items-center gap-2 font-semibold"
        >
          <BrainCircuit className="h-6 w-6 text-primary" />
          <span className="">PharmaPulse AI</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
