'use client';

import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Upload, Search, PanelLeft, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AppSidebar() {
  const pathname = usePathname();

  const menuItems = [
    {
      href: '/dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
    },
    {
      href: '/ingest',
      label: 'Data Ingestion',
      icon: Upload,
    },
    {
      href: '/search',
      label: 'Search',
      icon: Search,
    },
  ];

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="md:hidden">
              <SidebarTrigger><PanelLeft /></SidebarTrigger>
            </Button>
            <Bot className="w-6 h-6 text-primary" />
            <h1 className="text-lg font-semibold text-primary">Sahaayak</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{ children: item.label }}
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
      <SidebarFooter>
        <p className="text-xs text-muted-foreground p-2 group-data-[collapsible=icon]:hidden">
          Disaster Response Agent
        </p>
      </SidebarFooter>
    </>
  );
}
