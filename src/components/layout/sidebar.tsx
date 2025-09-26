"use client";

import * as React from 'react';
import {
  Sidebar as BaseSidebar,
  SidebarProvider as BaseSidebarProvider,
  SidebarHeader as BaseSidebarHeader,
  SidebarContent,
  SidebarFooter as BaseSidebarFooter,
  SidebarInset as BaseSidebarInset,
  SidebarTrigger,
  SidebarMenu,
} from '@/components/ui/sidebar';

export const SidebarProvider = BaseSidebarProvider;
export const SidebarInset = BaseSidebarInset;

export function Sidebar({ children }: { children: React.ReactNode }) {
  return (
    <BaseSidebar>
        <div className="flex flex-col h-full">
            {children}
        </div>
    </BaseSidebar>
  );
}

export function SidebarHeader({ children }: { children: React.ReactNode }) {
  return (
    <BaseSidebarHeader className="p-4 flex items-center gap-2">
      {children}
      <div className="flex-1" />
      <SidebarTrigger className="md:hidden" />
    </BaseSidebarHeader>
  );
}

export function SidebarBody({ children }: { children: React.ReactNode }) {
  return (
    <SidebarContent className="flex-1 p-2">
      <SidebarMenu>
        {children}
      </SidebarMenu>
    </SidebarContent>
  );
}

export function SidebarFooter({ children }: { children: React.ReactNode }) {
  return (
    <BaseSidebarFooter className="p-4">
      {children}
    </BaseSidebarFooter>
  );
}
