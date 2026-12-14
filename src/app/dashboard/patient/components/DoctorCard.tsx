import * as React from "react";
import { MapPin, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { InitialsAvatar } from "@/components/dashboard/primitives";
import type { Doctor } from "@/Types/Types";

/** Card medico usata da "I Miei Dottori" e "Cerca Dottore" (solo presentazione). */
export function DoctorCard({
    doctor,
    showPhone = false,
    children,
}: {
    doctor: Doctor;
    showPhone?: boolean;
    /** Azione in fondo alla card (es. bottone "Vedi Profilo") */
    children?: React.ReactNode;
}) {
    return (
        <div className="surface flex flex-col gap-4 p-5 transition-colors hover:border-primary/30">
            <div className="flex items-start gap-3.5">
                <InitialsAvatar firstName={doctor.firstName} lastName={doctor.lastName} className="size-12" />
                <div className="min-w-0 flex-1 space-y-1.5">
                    <h3 className="truncate text-base font-semibold text-foreground">
                        Dott. {doctor.firstName} {doctor.lastName}
                    </h3>
                    {doctor.specialization && (
                        <Badge variant="outline" className="max-w-full rounded-full border-transparent bg-primary/10 text-primary">
                            <span className="truncate">{doctor.specialization}</span>
                        </Badge>
                    )}
                </div>
            </div>

            <div className="space-y-2 border-t pt-4 text-sm text-muted-foreground">
                <p className="flex min-w-0 items-center gap-2">
                    <MapPin className="size-4 shrink-0" />
                    <span className="truncate">{doctor.place}, {doctor.province}</span>
                </p>
                {showPhone && (
                    <p className="flex min-w-0 items-center gap-2">
                        <Phone className="size-4 shrink-0" />
                        <span className="truncate">{doctor.phoneNumber}</span>
                    </p>
                )}
            </div>

            {children && <div className="mt-auto">{children}</div>}
        </div>
    );
}

/** Segnaposto di caricamento per la griglia dei medici. */
export function DoctorCardSkeleton() {
    return (
        <div className="surface flex flex-col gap-4 p-5">
            <div className="flex items-start gap-3.5">
                <Skeleton className="size-12 rounded-full" />
                <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-5 w-24 rounded-full" />
                </div>
            </div>
            <div className="space-y-2 border-t pt-4">
                <Skeleton className="h-3.5 w-2/3" />
                <Skeleton className="h-3.5 w-1/2" />
            </div>
        </div>
    );
}
