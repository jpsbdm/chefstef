"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetHeader,
} from "@/components/ui/sheet";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";

type AppShellProps = {
  user: { name: string } | null;
  children: React.ReactNode;
};

export function AppShell({ user, children }: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Navbar
        userName={user?.name ?? null}
        onMenuClick={() => setMenuOpen(true)}
      />
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="p-0 w-72">
          <SheetHeader className="p-4 border-b">
            <SheetTitle>Menu</SheetTitle>
          </SheetHeader>
          <Sidebar />
        </SheetContent>
      </Sheet>
      <main className="min-h-[calc(100vh-3.5rem)] p-4">{children}</main>
    </>
  );
}
