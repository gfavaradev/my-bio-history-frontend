"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, LogOut, Settings, Users } from "lucide-react";
import { logout } from "@/lib/api/auth";
import { Logo } from "@/components/brand/logo";
import { InitialsAvatar, NavSectionLabel, navItemClass } from "@/components/dashboard/primitives";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";

export default function Sidebar({
    open,
    setOpen,
}: {
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
    const pathname = usePathname() ?? "/dashboard/admin";
    const router = useRouter();

    const nav = [
        { label: "Dashboard", href: "/dashboard/admin", exact: true, icon: LayoutDashboard },
        { label: "Utenti", href: "/dashboard/admin/users", icon: Users },
        { label: "Impostazioni", href: "/dashboard/admin/settings", icon: Settings },
    ];

    const handleLogout = async () => {
        await logout();
        router.push("/");
    };

    const content = (
        <div className="flex h-full flex-col">
            <div className="flex h-16 shrink-0 items-center border-b px-5">
                <Logo href="/" />
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Navigazione admin">
                <NavSectionLabel className="pt-0">Amministrazione</NavSectionLabel>
                {nav.map((item) => {
                    const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
                    const Icon = item.icon;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={navItemClass({ active })}
                            onClick={() => setOpen(false)}
                            aria-current={active ? "page" : undefined}
                        >
                            <Icon aria-hidden="true" />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="shrink-0 space-y-1 border-t p-3">
                <div className="flex items-center gap-3 rounded-xl px-2 py-2">
                    <InitialsAvatar firstName="Admin" className="size-9 text-xs" />
                    <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-foreground">Amministratore</p>
                        <p className="truncate text-xs text-muted-foreground">Admin</p>
                    </div>
                </div>
                <button
                    type="button"
                    className={navItemClass({ danger: true })}
                    onClick={handleLogout}
                >
                    <LogOut aria-hidden="true" />
                    Logout
                </button>
            </div>
        </div>
    );

    return (
        <>
            {/* Desktop */}
            <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r bg-sidebar text-sidebar-foreground lg:flex">
                {content}
            </aside>

            {/* Mobile */}
            <Sheet open={open} onOpenChange={setOpen}>
                <SheetContent side="left" className="w-72 gap-0 bg-sidebar p-0 text-sidebar-foreground sm:max-w-72 lg:hidden">
                    <SheetTitle className="sr-only">Menu di navigazione</SheetTitle>
                    <SheetDescription className="sr-only">Sezioni del pannello di amministrazione</SheetDescription>
                    {content}
                </SheetContent>
            </Sheet>
        </>
    );
}
