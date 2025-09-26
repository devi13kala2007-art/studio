import React from 'react';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarBody, SidebarFooter, SidebarInset } from '@/components/layout/sidebar';
import { Logo } from '@/components/logo';
import { MainNav } from '@/components/main-nav';
import { UserProfile } from '@/components/user-profile';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarBody>
          <MainNav />
        </SidebarBody>
        <SidebarFooter>
          <UserProfile />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
