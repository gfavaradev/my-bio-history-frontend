'use client';

import React, { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState, PageHeader } from "@/components/dashboard/primitives";
import { getMyPatientAppointments } from "@/lib/api/appointment";
import { AppointmentResponseDTO } from "@/Types/Types";
import { CalendarDays, ClipboardClock, Clock, TextQuote, User } from "lucide-react";

const statusBadgeClass = "rounded-full border-transparent px-2.5";

export default function PatientAppointments() {
    const [appointments, setAppointments] = useState<AppointmentResponseDTO[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const data = await getMyPatientAppointments();
                setAppointments(data);
            } catch (error) {
                console.error("Errore nel caricamento degli appuntamenti:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAppointments();
    }, []);

    const getStatusBadge = (status: string) => {
        switch (status?.toUpperCase()) {
            case 'PENDING': return <Badge variant="outline" className={`${statusBadgeClass} bg-warning/18 text-warning-foreground dark:text-warning`}>In Attesa</Badge>;
            case 'CONFIRMED': return <Badge variant="outline" className={`${statusBadgeClass} bg-success/12 text-success`}>Confermato</Badge>;
            case 'CANCELLED': return <Badge variant="outline" className={`${statusBadgeClass} bg-destructive/10 text-destructive`}>Annullato</Badge>;
            default: return <Badge variant="outline" className={`${statusBadgeClass} bg-muted text-muted-foreground`}>{status}</Badge>;
        }
    };

    return (
        <div className="space-y-6">
            <PageHeader
                icon={<ClipboardClock />}
                title="I Miei Appuntamenti"
                description="Visualizza e gestisci le tue visite prenotate."
            />

            {loading ? (
                <div className="space-y-3" role="status" aria-label="Caricamento appuntamenti...">
                    {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="surface flex items-center gap-4 p-4 sm:p-5">
                            <Skeleton className="size-16 shrink-0 rounded-xl" />
                            <div className="flex-1 space-y-2">
                                <Skeleton className="h-4 w-48 max-w-full" />
                                <Skeleton className="h-3 w-64 max-w-full" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : appointments.length > 0 ? (
                <ul className="space-y-3">
                    {appointments.map((app) => {
                        const date = new Date(app.startTime);
                        return (
                            <li
                                key={app.id}
                                className="surface flex flex-col gap-4 p-4 transition-colors hover:border-primary/30 sm:p-5 md:flex-row md:items-center"
                            >
                                <div className="flex min-w-0 flex-1 items-center gap-4">
                                    <div className="flex size-16 shrink-0 flex-col items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <span className="text-2xl leading-none font-bold">{date.getDate()}</span>
                                        <span className="mt-1 text-[11px] font-semibold tracking-wide uppercase">
                                            {date.toLocaleDateString("it-IT", { month: "short" })}
                                        </span>
                                    </div>
                                    <div className="min-w-0 space-y-1.5">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="font-semibold text-foreground">Appuntamento #{app.id}</span>
                                            {getStatusBadge(app.status)}
                                        </div>
                                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                                            <span className="flex items-center gap-1.5">
                                                <CalendarDays className="size-4" />
                                                {date.toLocaleDateString()}
                                            </span>
                                            <span className="flex items-center gap-1.5">
                                                <Clock className="size-4" />
                                                {date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                                            </span>
                                            <span className="flex items-center gap-1.5">
                                                <User className="size-4" />
                                                ID Dottore: {app.doctorId}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                {app.reason && (
                                    <div className="flex items-start gap-2 rounded-xl border bg-muted/40 p-3 md:max-w-xs">
                                        <TextQuote className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                                        <p className="text-sm text-foreground italic">&ldquo;{app.reason}&rdquo;</p>
                                    </div>
                                )}
                            </li>
                        );
                    })}
                </ul>
            ) : (
                <EmptyState
                    icon={<CalendarDays />}
                    title="Nessun appuntamento trovato"
                    description="Le visite che prenoti dalla sezione Cerca Dottore compariranno qui."
                />
            )}
        </div>
    );
}
