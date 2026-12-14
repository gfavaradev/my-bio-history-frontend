"use client";

import { Menu } from "lucide-react";
import { ThemeToggle } from "@/components/theme-switch";
import { Button } from "@/components/ui/button";
import { InitialsAvatar } from "@/components/dashboard/primitives";

export default function AdminHeader({ setOpen }: { setOpen: React.Dispatch<React.SetStateAction<boolean>> }) {
    return (
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-md lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
                <Button
                    variant="ghost"
                    size="icon"
                    className="-ml-1 lg:hidden"
                    onClick={() => setOpen((s) => !s)}
                    aria-label="Apri menu"
                >
                    <Menu className="size-5" />
                </Button>
                <div className="min-w-0">
                    <h1 className="truncate text-base font-semibold text-foreground">Ciao, Admin</h1>
                    <p className="hidden truncate text-xs text-muted-foreground sm:block">Pannello di amministrazione</p>
                </div>
            </div>
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                <ThemeToggle />
                <InitialsAvatar firstName="Admin" className="size-9 text-xs" />
            </div>
        </header>
    );
}
