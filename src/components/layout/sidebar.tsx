'use client';

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  Calendar,
  Home,
  Sparkles,
  Rocket,
  Newspaper,
  Orbit,
  Shapes,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function AppSidebar() {
  const pathname = usePathname();

  const menuItems = [
    {
      href: '/',
      label: 'Events',
      icon: Home,
    },
    {
      href: '/calendar',
      label: 'Calendar',
      icon: Calendar,
    },
    {
      href: '/daily',
      label: 'Daily Update',
      icon: Newspaper,
    },
    {
      href: '/recommendations',
      label: 'For You',
      icon: Sparkles,
    },
    {
      href: '/solar-system',
      label: 'Solar System',
      icon: Orbit,
    },
    {
      href: '/constellations',
      label: 'Constellations',
      icon: Shapes,
    }
  ];

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
            <Rocket className="w-8 h-8 text-primary" />
            <span className="font-headline text-lg font-bold">Cosmic Chronos</span>
        </div>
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
      <SidebarFooter>
        <p className="text-xs text-muted-foreground px-2 group-data-[collapsible=icon]:hidden">
            © {new Date().getFullYear()} Cosmic Chronos
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
