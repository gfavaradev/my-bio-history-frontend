"use client";

import { useState } from "react";
import AdminSidebar from "./components/sidebar";
import AdminHeader from "./components/header";

export default function AdminLayout({ children }: { children: React.ReactNode }) {

    const [open, setOpen] = useState(false);

    return (
        <div className="flex min-h-screen w-full bg-background text-foreground">
            <AdminSidebar open={open} setOpen={setOpen} />
            <div className="flex min-w-0 flex-1 flex-col">
                <AdminHeader setOpen={setOpen} />
                <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
                    <div className="mx-auto w-full max-w-7xl space-y-6">{children}</div>
                </main>
            </div>
        </div>
    );
}
