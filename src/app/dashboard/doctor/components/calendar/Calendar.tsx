import LegendColors from "./components/LegendColors";
import { useEffect, useMemo, useState, useCallback } from "react";
import { getWeekDays, startWeek, addDays, timeSlots } from "@/lib/calendar";
import { api } from "@/lib/api/api";
import { AppointmentResponseDTO } from "@/Types/Types";
import { CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, Plus, Search, X } from "lucide-react";
import { PageHeader } from "@/components/dashboard/primitives";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type ViewMode = "weekly" | "monthly";

/* Colori di categoria (stato appuntamento) — token di tema, funzionano anche in dark. */
const statusTones: Record<string, { chip: string; dot: string }> = {
    SCHEDULED: { chip: "bg-primary/15 text-primary border-primary", dot: "bg-primary" },
    CONFIRMED: { chip: "bg-success/15 text-success border-success", dot: "bg-success" },
    CANCELLED: { chip: "bg-destructive/12 text-destructive border-destructive", dot: "bg-destructive" },
    COMPLETED: { chip: "bg-muted text-muted-foreground border-muted-foreground/50", dot: "bg-muted-foreground" },
};
const fallbackTone = { chip: "bg-info/15 text-info border-info", dot: "bg-info" };
const toneFor = (status?: string) => (status && statusTones[status]) || fallbackTone;

export default function Calendar() {
    const [anchorDate, setAnchorDate] = useState(new Date());
    const [appointments, setAppointments] = useState<AppointmentResponseDTO[]>([]);
    const [patientNames, setPatientNames] = useState<Record<number, string>>({});
    const [toggleCalendar, setToggleCalendar] = useState(false);
    const [viewMode, setViewMode] = useState<ViewMode>("weekly");
    const [selectedAppointment, setSelectedAppointment] = useState<AppointmentResponseDTO | null>(null);

    const weekStart = startWeek(anchorDate);
    const weekDays = getWeekDays(weekStart);
    const slots = timeSlots();

    useEffect(() => {
        async function fetchAppointments() {
            try {
                const res = await api.get("/appointments/doctor/me");
                setAppointments(res.data);
            } catch (error) {
                console.error("Failed to fetch appointments:", error);
            }
        }
        fetchAppointments();
    }, []);

    // Fetch patient names for all unique patientIds
    useEffect(() => {
        const uniqueIds = [...new Set(appointments.map(a => a.patientId))];
        const missingIds = uniqueIds.filter(id => !(id in patientNames));

        if (missingIds.length === 0) return;

        async function fetchPatients() {
            const entries: [number, string][] = [];
            await Promise.all(
                missingIds.map(async (id) => {
                    try {
                        const { data } = await api.get(`/patients/byId/${id}`);
                        entries.push([id, `${data.firstName} ${data.lastName}`]);
                    } catch {
                        entries.push([id, `Paziente #${id}`]);
                    }
                })
            );
            setPatientNames(prev => {
                const next = { ...prev };
                entries.forEach(([id, name]) => { next[id] = name; });
                return next;
            });
        }
        fetchPatients();
    }, [appointments]);

    const getPatientName = useCallback((patientId: number) => {
        return patientNames[patientId] ?? "...";
    }, [patientNames]);

    const normalizedAppointments = useMemo(() => {
        const START_HOUR = 9;
        const STEP = 30;

        return appointments.map(a => {
            const date = new Date(a.startTime);

            const dayIndex = weekDays.findIndex(d =>
                d.getFullYear() === date.getFullYear() &&
                d.getMonth() === date.getMonth() &&
                d.getDate() === date.getDate()
            );

            const minutesFromStart =
                (date.getHours() - START_HOUR) * 60 + date.getMinutes();

            const slotIndex = Math.floor(minutesFromStart / STEP);

            return {
                ...a,
                dayIndex,
                slotIndex,
            };
        });
    }, [appointments, weekDays]);

    const monthDays = useMemo(() => {
        const year = anchorDate.getFullYear();
        const month = anchorDate.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);

        const startOffset = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;
        const days: (Date | null)[] = [];

        for (let i = 0; i < startOffset; i++) {
            days.push(null);
        }
        for (let d = 1; d <= lastDay.getDate(); d++) {
            days.push(new Date(year, month, d));
        }
        while (days.length % 7 !== 0) {
            days.push(null);
        }

        return days;
    }, [anchorDate]);

    const appointmentsByDate = useMemo(() => {
        const map = new Map<string, AppointmentResponseDTO[]>();
        appointments.forEach(a => {
            const date = new Date(a.startTime);
            const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
            if (!map.has(key)) map.set(key, []);
            map.get(key)!.push(a);
        });
        return map;
    }, [appointments]);

    function navigatePrev() {
        if (viewMode === "weekly") {
            setAnchorDate(prev => addDays(prev, -7));
        } else {
            setAnchorDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
        }
    }

    function navigateNext() {
        if (viewMode === "weekly") {
            setAnchorDate(prev => addDays(prev, 7));
        } else {
            setAnchorDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
        }
    }

    function selectViewMode(mode: ViewMode) {
        setViewMode(mode);
        setToggleCalendar(false);
    }

    const statusLabels: Record<string, string> = {
        SCHEDULED: "Programmato",
        CONFIRMED: "Confermato",
        CANCELLED: "Cancellato",
        COMPLETED: "Completato",
    };

    const headerLabel = viewMode === "weekly"
        ? `${weekDays[0].toLocaleDateString("it-IT", { day: "numeric", month: "short" })} - ${weekDays[6].toLocaleDateString("it-IT", { day: "numeric", month: "short", year: "numeric" })}`
        : anchorDate.toLocaleDateString("it-IT", { month: "long", year: "numeric" });

    const dayNames = ["LUN", "MAR", "MER", "GIO", "VEN", "SAB", "DOM"];
    const today = new Date();

    const viewOptions: { mode: ViewMode; label: string }[] = [
        { mode: "weekly", label: "Settimanale" },
        { mode: "monthly", label: "Mensile" },
    ];

    return (
        <div className="space-y-6">
            <PageHeader
                title="Calendario"
                description="Visite e appuntamenti dei tuoi pazienti."
                icon={<CalendarDays />}
                actions={
                    <Button>
                        <Plus />
                        Aggiungi visita
                    </Button>
                }
            />

            <section className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_220px]">
                <div className="surface min-w-0 overflow-hidden">
                    {/* Toolbar */}
                    <div className="flex flex-col gap-3 border-b p-4 md:flex-row md:items-center md:justify-between">
                        <div className="flex flex-wrap items-center gap-2">
                            <Button variant="outline" size="sm" onClick={() => setAnchorDate(new Date())}>
                                Oggi
                            </Button>
                            <div className="flex items-center">
                                <Button variant="ghost" size="icon" className="size-8" onClick={navigatePrev} aria-label="Periodo precedente">
                                    <ChevronLeft />
                                </Button>
                                <Button variant="ghost" size="icon" className="size-8" onClick={navigateNext} aria-label="Periodo successivo">
                                    <ChevronRight />
                                </Button>
                            </div>
                            <h3 aria-live="polite" className="text-base font-semibold text-foreground capitalize">
                                {headerLabel}
                            </h3>
                        </div>

                        <div className="flex items-center gap-2">
                            <div className="relative flex-1 md:w-56 md:flex-none">
                                <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Input type="search" placeholder="Ricerca paziente" aria-label="Ricerca paziente" className="h-9 pl-9" />
                            </div>

                            <div className="relative">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-9"
                                    onClick={() => setToggleCalendar(prev => !prev)}
                                    aria-haspopup="menu"
                                    aria-expanded={toggleCalendar}
                                >
                                    {viewMode === "weekly" ? "Settimanale" : "Mensile"}
                                    <ChevronDown className={cn("transition-transform duration-200", toggleCalendar && "rotate-180")} />
                                </Button>
                                {toggleCalendar && (
                                    <div
                                        role="menu"
                                        className="absolute top-full right-0 z-20 mt-2 w-40 rounded-xl border bg-popover p-1 text-popover-foreground shadow-(--shadow-elevated) animate-in fade-in zoom-in-95"
                                    >
                                        {viewOptions.map(option => (
                                            <button
                                                key={option.mode}
                                                type="button"
                                                role="menuitemradio"
                                                aria-checked={viewMode === option.mode}
                                                onClick={() => selectViewMode(option.mode)}
                                                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent"
                                            >
                                                {option.label}
                                                {viewMode === option.mode && <Check className="size-4 text-primary" />}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {viewMode === "weekly" ? (
                        <div className="overflow-x-auto">
                            <div className="min-w-[720px]">
                                <div className="grid grid-cols-[72px_repeat(7,1fr)] border-b bg-muted/40">
                                    <div />
                                    {weekDays.map(d => {
                                        const isToday = d.toDateString() === today.toDateString();
                                        return (
                                            <div
                                                key={d.toISOString()}
                                                className="flex flex-col items-center justify-center gap-1 border-l py-2.5"
                                            >
                                                <span className={cn("text-[11px] font-medium tracking-wide uppercase", isToday ? "text-primary" : "text-muted-foreground")}>
                                                    {d.toLocaleDateString("it-IT", { weekday: "short" })}
                                                </span>
                                                <span
                                                    className={cn(
                                                        "inline-flex size-8 items-center justify-center rounded-full text-sm font-semibold",
                                                        isToday ? "bg-primary text-primary-foreground" : "text-foreground"
                                                    )}
                                                >
                                                    {d.getDate()}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div>
                                    {slots.map(hour => (
                                        <div
                                            key={hour.index}
                                            className="grid h-14 grid-cols-[72px_repeat(7,1fr)] border-b last:border-b-0"
                                        >
                                            <div className="flex items-start justify-end pt-1.5 pr-3 text-xs font-medium text-muted-foreground tabular-nums">
                                                {hour.label}
                                            </div>

                                            {weekDays.map((d, colIndex) => (
                                                <div
                                                    key={colIndex}
                                                    className={cn(
                                                        "relative border-l transition-colors hover:bg-muted/50",
                                                        d.toDateString() === today.toDateString() && "bg-primary/[0.03]"
                                                    )}
                                                >
                                                    {normalizedAppointments.map(a =>
                                                        a.dayIndex === colIndex &&
                                                        a.slotIndex === hour.index &&
                                                        a.status ? (
                                                            <button
                                                                key={a.id}
                                                                type="button"
                                                                className={cn(
                                                                    "absolute inset-1 overflow-hidden rounded-md border-l-[3px] px-2 py-1 text-left text-xs font-medium transition-shadow outline-none hover:shadow-(--shadow-soft) focus-visible:ring-[3px] focus-visible:ring-ring/50",
                                                                    toneFor(a.status).chip
                                                                )}
                                                                onClick={() => setSelectedAppointment(a)}
                                                            >
                                                                <div className="font-semibold tabular-nums">
                                                                    {new Date(a.startTime).toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" })}
                                                                </div>
                                                                <p className="truncate">{getPatientName(a.patientId)}</p>
                                                            </button>
                                                        ) : null
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <div className="min-w-[640px]">
                                <div className="grid grid-cols-7 border-b bg-muted/40">
                                    {dayNames.map(name => (
                                        <div key={name} className="flex h-10 items-center justify-center border-l text-[11px] font-medium tracking-wide text-muted-foreground uppercase first:border-l-0">
                                            {name}
                                        </div>
                                    ))}
                                </div>

                                <div className="grid grid-cols-7">
                                    {monthDays.map((day, i) => {
                                        const key = day ? `${day.getFullYear()}-${day.getMonth()}-${day.getDate()}` : `empty-${i}`;
                                        const dayAppointments = day ? (appointmentsByDate.get(key) ?? []) : [];
                                        const isToday = day?.toDateString() === today.toDateString();

                                        return (
                                            <div
                                                key={key}
                                                className={cn(
                                                    "min-h-24 border-b border-l p-1.5 [&:nth-child(7n+1)]:border-l-0",
                                                    day ? "transition-colors hover:bg-muted/50" : "bg-muted/30",
                                                    isToday && "bg-primary/[0.04]"
                                                )}
                                            >
                                                {day && (
                                                    <>
                                                        <div className="mb-1 flex justify-end">
                                                            <span
                                                                className={cn(
                                                                    "inline-flex size-7 items-center justify-center rounded-full text-xs font-semibold",
                                                                    isToday ? "bg-primary text-primary-foreground" : "text-foreground"
                                                                )}
                                                            >
                                                                {day.getDate()}
                                                            </span>
                                                        </div>
                                                        <div className="space-y-1">
                                                            {dayAppointments.map(a => (
                                                                <button
                                                                    key={a.id}
                                                                    type="button"
                                                                    className={cn(
                                                                        "block w-full truncate rounded-md border-l-[3px] px-2 py-1 text-left text-xs font-medium transition-shadow outline-none hover:shadow-(--shadow-soft) focus-visible:ring-[3px] focus-visible:ring-ring/50",
                                                                        toneFor(a.status).chip
                                                                    )}
                                                                    onClick={() => setSelectedAppointment(a)}
                                                                >
                                                                    <span className="tabular-nums">
                                                                        {new Date(a.startTime).toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" })}
                                                                    </span>
                                                                    {" - "}{getPatientName(a.patientId)}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <aside className="surface p-5">
                    <h3 className="mb-4 text-base font-semibold text-foreground">Legenda colori</h3>
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                        {Object.keys(statusLabels).map(status => (
                            <LegendColors key={status} label={statusLabels[status]} color={toneFor(status).dot} />
                        ))}
                    </div>
                </aside>
            </section>

            {/* Appointment detail modal */}
            {selectedAppointment && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 p-4 backdrop-blur-sm animate-in fade-in"
                    onClick={() => setSelectedAppointment(null)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="appointment-detail-title"
                        className="w-full max-w-md rounded-2xl border bg-card p-6 text-card-foreground shadow-(--shadow-elevated) animate-in fade-in zoom-in-95"
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="mb-5 flex items-start justify-between gap-4">
                            <h2 id="appointment-detail-title" className="text-lg font-semibold text-foreground">Dettaglio Appuntamento</h2>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="-mt-1.5 -mr-2 text-muted-foreground hover:text-foreground"
                                onClick={() => setSelectedAppointment(null)}
                                aria-label="Chiudi"
                            >
                                <X />
                            </Button>
                        </div>

                        <dl className="space-y-4">
                            <div className="space-y-0.5">
                                <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Paziente</dt>
                                <dd className="text-sm font-semibold text-foreground">{getPatientName(selectedAppointment.patientId)}</dd>
                            </div>
                            <div className="space-y-0.5">
                                <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Data e ora</dt>
                                <dd className="text-sm font-semibold text-foreground first-letter:uppercase">
                                    {new Date(selectedAppointment.startTime).toLocaleString("it-IT", {
                                        weekday: "long",
                                        day: "numeric",
                                        month: "long",
                                        year: "numeric",
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    })}
                                </dd>
                            </div>
                            <div className="space-y-1">
                                <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Stato</dt>
                                <dd>
                                    <span
                                        className={cn(
                                            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold",
                                            toneFor(selectedAppointment.status).chip
                                        )}
                                    >
                                        <span aria-hidden="true" className={cn("size-1.5 rounded-full", toneFor(selectedAppointment.status).dot)} />
                                        {statusLabels[selectedAppointment.status] ?? selectedAppointment.status}
                                    </span>
                                </dd>
                            </div>
                            {selectedAppointment.reason && (
                                <div className="space-y-0.5">
                                    <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Motivo</dt>
                                    <dd className="text-sm font-semibold text-foreground">{selectedAppointment.reason}</dd>
                                </div>
                            )}
                            <div className="space-y-0.5">
                                <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">ID Appuntamento</dt>
                                <dd className="text-sm font-semibold text-foreground tabular-nums">#{selectedAppointment.id}</dd>
                            </div>
                        </dl>
                    </div>
                </div>
            )}
        </div>
    );
}
