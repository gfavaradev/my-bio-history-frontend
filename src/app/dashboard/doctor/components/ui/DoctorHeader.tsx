import { Bell, Menu } from "lucide-react";
import { useState } from "react";
import { useDoctor } from "../shared/DoctorProvider";
import { DoctorSidebarContent } from "./SidebarDoctor";
import { ThemeToggle } from "@/components/theme-switch";
import { InitialsAvatar } from "@/components/dashboard/primitives";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export default function DoctorHeader() {
  const { doctor, loading } = useDoctor();
  const [menuOpen, setMenuOpen] = useState(false);
  const today = new Date().toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long" });

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-md lg:px-8">
      <div className="flex min-w-0 items-center gap-2">
        {/* Menu mobile */}
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="-ml-1 shrink-0 lg:hidden" aria-label="Apri menu">
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 gap-0 bg-sidebar p-0 text-sidebar-foreground sm:max-w-xs">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <SheetDescription className="sr-only">Navigazione della dashboard medico</SheetDescription>
            <DoctorSidebarContent onNavigate={() => setMenuOpen(false)} />
          </SheetContent>
        </Sheet>

        {/* Saluto */}
        <div className="min-w-0">
          {loading ? (
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-48 max-w-full" />
              <Skeleton className="h-3 w-32" />
            </div>
          ) : (
            <>
              <p className="truncate text-base font-semibold text-foreground">
                Bentornato, Dott. {doctor?.firstName} {doctor?.lastName}
              </p>
              <p suppressHydrationWarning className="truncate text-xs text-muted-foreground first-letter:uppercase">
                {today}
              </p>
            </>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <ThemeToggle />
        <Button variant="ghost" size="icon" aria-label="Notifiche" className="text-muted-foreground hover:text-foreground">
          <Bell className="size-[18px]" />
        </Button>
        <InitialsAvatar firstName={doctor?.firstName} lastName={doctor?.lastName} className="ml-1 size-9 text-xs" />
      </div>
    </header>
  );
}
