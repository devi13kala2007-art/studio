'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { Cog, LayoutDashboard } from 'lucide-react';
import { cn } from '@/lib/utils';

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/settings', label: 'Settings', icon: Cog },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <nav>
      <ul>
        {links.map((link) => {
          const isActive = pathname.startsWith(link.href);
          return (
            <SidebarMenuItem key={link.href}>
              <Link href={link.href} legacyBehavior passHref>
                <SidebarMenuButton
                  asChild
                  className={cn(
                    'w-full justify-start',
                    isActive && 'bg-accent text-accent-foreground'
                  )}
                  isActive={isActive}
                >
                  <a>
                    <link.icon className="h-5 w-5 mr-3" />
                    <span className="truncate">{link.label}</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          );
        })}
      </ul>
    </nav>
  );
}
