"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "@/components/brand/logo";
import { NavMenu } from "./nav-menu";

export const NavigationSheet = () => {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Apri menu">
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="flex w-[85vw] max-w-xs flex-col gap-0 p-0">
        <SheetHeader className="border-b px-5 py-4">
          <SheetTitle asChild>
            <div>
              <Logo />
            </div>
          </SheetTitle>
          <SheetDescription className="sr-only">Menu di navigazione</SheetDescription>
        </SheetHeader>
        <div className="flex-1 px-3 py-4">
          <NavMenu orientation="vertical" onNavigate={() => setOpen(false)} />
        </div>
        <div className="space-y-2 border-t p-4">
          <Button asChild size="lg" className="w-full">
            <Link href="/auth?mode=register" onClick={() => setOpen(false)}>
              Crea account
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="w-full">
            <Link href="/auth" onClick={() => setOpen(false)}>
              Accedi
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
};
