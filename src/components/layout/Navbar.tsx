"use client";

import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

type NavbarProps = {
  userName?: string | null;
  onMenuClick: () => void;
};

export function Navbar({ userName, onMenuClick }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 flex h-14 items-center gap-2 border-b bg-background px-4">
      <Button
        variant="ghost"
        size="icon"
        aria-label="Abrir menu"
        onClick={onMenuClick}
      >
        <Menu className="size-5" />
      </Button>
      <span className="font-semibold">Marmitas Manager</span>
      {userName && (
        <span className="ml-auto text-sm text-muted-foreground truncate max-w-[120px] sm:max-w-[200px]">
          {userName}
        </span>
      )}
    </header>
  );
}
