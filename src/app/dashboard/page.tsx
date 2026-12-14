"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { LogoMark } from "@/components/brand/logo";
import { getCurrentUserRole } from "@/lib/api/auth";

const DASHBOARD_BY_ROLE: Record<string, string> = {
    ADMIN: "/dashboard/admin",
    DOCTOR: "/dashboard/doctor",
    PATIENT: "/dashboard/patient",
};

// Il middleware reindirizza già quando l'access token è presente; qui arriva chi ha solo il
// refresh token (o viene rimandato da una dashboard non sua): il ruolo lo chiediamo al backend.
export default function DashboardRedirectPage() {
    const router = useRouter();

    useEffect(() => {
        getCurrentUserRole()
            .then((role) => router.replace(DASHBOARD_BY_ROLE[role ?? ""] ?? "/auth"))
            .catch(() => router.replace("/auth"));
    }, [router]);

    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center gap-5 bg-background p-6">
            <LogoMark className="size-12" />
            <div role="status" aria-live="polite" className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Loader2 className="size-4 animate-spin text-primary" />
                Reindirizzamento in corso...
            </div>
        </div>
    );
}
