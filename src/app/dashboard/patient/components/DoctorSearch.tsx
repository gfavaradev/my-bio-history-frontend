'use client';

import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Doctor, AppointmentCreateDTO } from "@/Types/Types";
import { getAllDoctors } from "@/lib/api/doctor";
import { addDoctorToPatient } from "@/lib/api/patient";
import { createAppointment } from "@/lib/api/appointment";
import { Stethoscope, MapPin, Search, CalendarDays, TextQuote, Loader2, CalendarCheck } from "lucide-react";
import { toast } from "react-hot-toast";
import { EmptyState, InitialsAvatar, PageHeader } from "@/components/dashboard/primitives";
import { DoctorCard, DoctorCardSkeleton } from "./DoctorCard";

interface DoctorSearchProps {
    patientId: number;
}

const fieldIconClass = "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground";

export default function DoctorSearch({ patientId }: DoctorSearchProps) {
    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [loading, setLoading] = useState(false);
    const [bookingLoading, setBookingLoading] = useState(false);
    const [filters, setFilters] = useState({
        lastName: "",
        place: "",
        specialization: ""
    });
    const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
    const [appointmentData, setAppointmentData] = useState({
        appointmentDate: "",
        reason: ""
    });

    const fetchDoctors = async () => {
        setLoading(true);
        try {
            const data = await getAllDoctors(filters.lastName, filters.place, filters.specialization);
            setDoctors(data);
        } catch (error) {
            console.error("Errore nel caricamento dei dottori:", error);
            toast.error("Errore nel caricamento dei dottori");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDoctors();
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        fetchDoctors();
    };

    const handleAssociateAndBook = async (doctorId: number) => {
        if (!appointmentData.appointmentDate || !appointmentData.reason) {
            toast.error("Inserisci data e motivo dell'appuntamento");
            return;
        }

        setBookingLoading(true);
        try {
            const dto: AppointmentCreateDTO = {
                doctorId,
                appointmentDate: appointmentData.appointmentDate,
                reason: appointmentData.reason
            };

            // Esegue entrambe le operazioni in contemporanea
            await Promise.all([
                addDoctorToPatient(doctorId),
                createAppointment(dto)
            ]);

            toast.success("Dottore associato e appuntamento fissato con successo!");
            setAppointmentData({ appointmentDate: "", reason: "" });
            setSelectedDoctor(null); // Chiude il dialogo (se gestito tramite stato aperto)
        } catch (error) {
            console.error("Errore durante l'operazione:", error);
            toast.error("Si è verificato un errore durante la prenotazione");
        } finally {
            setBookingLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <PageHeader
                icon={<Search />}
                title="Cerca un Dottore"
                description="Trova il professionista più adatto alle tue esigenze."
            />

            <form
                onSubmit={handleSearch}
                className="surface grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,1fr))_auto]"
            >
                <div className="relative">
                    <Search className={fieldIconClass} />
                    <Input
                        placeholder="Cognome"
                        aria-label="Cognome"
                        className="pl-9"
                        value={filters.lastName}
                        onChange={(e) => setFilters({ ...filters, lastName: e.target.value })}
                    />
                </div>
                <div className="relative">
                    <MapPin className={fieldIconClass} />
                    <Input
                        placeholder="Luogo"
                        aria-label="Luogo"
                        className="pl-9"
                        value={filters.place}
                        onChange={(e) => setFilters({ ...filters, place: e.target.value })}
                    />
                </div>
                <div className="relative">
                    <Stethoscope className={fieldIconClass} />
                    <Input
                        placeholder="Specializzazione"
                        aria-label="Specializzazione"
                        className="pl-9"
                        value={filters.specialization}
                        onChange={(e) => setFilters({ ...filters, specialization: e.target.value })}
                    />
                </div>
                <Button type="submit" disabled={loading} className="h-10">
                    {loading ? <Loader2 className="animate-spin" /> : <Search />}
                    Cerca
                </Button>
            </form>

            {loading ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3" role="status" aria-label="Caricamento in corso...">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <DoctorCardSkeleton key={i} />
                    ))}
                </div>
            ) : doctors.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {doctors.map((doctor) => (
                        <DoctorCard key={doctor.id} doctor={doctor}>
                            <Dialog onOpenChange={(open) => { if(!open) setSelectedDoctor(null); }}>
                                <DialogTrigger asChild>
                                    <Button variant="outline" className="w-full" onClick={() => setSelectedDoctor(doctor)}>
                                        Vedi Profilo
                                    </Button>
                                </DialogTrigger>
                                <DialogContent className="rounded-2xl bg-card shadow-(--shadow-elevated) sm:max-w-md">
                                    <DialogHeader>
                                        <DialogTitle>Profilo Dottore & Prenotazione</DialogTitle>
                                        <DialogDescription className="sr-only">
                                            Scegli data e motivo della visita per fissare un appuntamento.
                                        </DialogDescription>
                                    </DialogHeader>
                                    {selectedDoctor && (
                                        <div className="space-y-5">
                                            <div className="flex flex-col items-center gap-2 rounded-2xl border bg-muted/40 p-5 text-center">
                                                <InitialsAvatar
                                                    firstName={selectedDoctor.firstName}
                                                    lastName={selectedDoctor.lastName}
                                                    className="size-16 text-lg"
                                                />
                                                <h3 className="text-lg font-semibold text-foreground">
                                                    Dott. {selectedDoctor.firstName} {selectedDoctor.lastName}
                                                </h3>
                                                {selectedDoctor.specialization && (
                                                    <Badge variant="outline" className="rounded-full border-transparent bg-primary/10 text-primary">
                                                        {selectedDoctor.specialization}
                                                    </Badge>
                                                )}
                                            </div>

                                            <div className="space-y-4">
                                                <div className="grid gap-2">
                                                    <Label htmlFor="appointment-date">
                                                        <CalendarDays className="size-4 text-muted-foreground" />
                                                        Data Appuntamento
                                                    </Label>
                                                    <Input
                                                        id="appointment-date"
                                                        type="datetime-local"
                                                        value={appointmentData.appointmentDate}
                                                        onChange={(e) => setAppointmentData({...appointmentData, appointmentDate: e.target.value})}
                                                    />
                                                </div>
                                                <div className="grid gap-2">
                                                    <Label htmlFor="appointment-reason">
                                                        <TextQuote className="size-4 text-muted-foreground" />
                                                        Motivo della visita
                                                    </Label>
                                                    <Input
                                                        id="appointment-reason"
                                                        placeholder="Esempio: Controllo annuale"
                                                        value={appointmentData.reason}
                                                        onChange={(e) => setAppointmentData({...appointmentData, reason: e.target.value})}
                                                    />
                                                </div>
                                            </div>

                                            <Button
                                                className="w-full"
                                                size="lg"
                                                onClick={() => handleAssociateAndBook(selectedDoctor.id)}
                                                disabled={bookingLoading}
                                            >
                                                {bookingLoading ? <Loader2 className="animate-spin" /> : <CalendarCheck />}
                                                {bookingLoading ? "Elaborazione..." : "Conferma e Fissa Appuntamento"}
                                            </Button>
                                        </div>
                                    )}
                                </DialogContent>
                            </Dialog>
                        </DoctorCard>
                    ))}
                </div>
            ) : (
                <EmptyState
                    icon={<Search />}
                    title="Nessun dottore trovato"
                    description="Prova a modificare i filtri di ricerca."
                />
            )}
        </div>
    );
}
