"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Pencil, Save, X, Plus, Trash2, Syringe, RefreshCw, Search, CalendarDays, CalendarClock } from "lucide-react";
import { getCurrentPatient } from "@/lib/api/patient";
import { getVaccinesByPatientId, createVaccine, updateVaccine, softDeleteVaccine } from "@/lib/api/vaccine";
import { Vaccine, Patient } from "@/Types/Types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState, IconBadge, PageHeader } from "@/components/dashboard/primitives";
import { cn } from "@/lib/utils";

export default function VaccinePage() {
    const [patient, setPatient] = useState<Patient | null>(null);
    const [vaccines, setVaccines] = useState<Vaccine[]>([]);
    const [loading, setLoading] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [creating, setCreating] = useState(false);
    const [search, setSearch] = useState("");
    const [editData, setEditData] = useState({
        name: "",
        vaccinationBooster: "",
        type: "",
        vaccinationDate: "",
        createdAt: "",
    });

    useEffect(() => {
        fetchPatientAndVaccines();
    }, []);

    async function fetchPatientAndVaccines() {
        setLoading(true);
        try {
            const currentPatient = await getCurrentPatient();
            setPatient(currentPatient);
            const vaccinesData = await getVaccinesByPatientId(currentPatient.id);
            setVaccines(vaccinesData);
        } catch (error) {
            console.error(error);
            toast.error("Errore nel caricamento dei vaccini.");
        } finally {
            setLoading(false);
        }
    }

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return vaccines;
        return vaccines.filter(vaccine =>
            vaccine.name.toLowerCase().includes(q) ||
            vaccine.type.toLowerCase().includes(q)
        );
    }, [search, vaccines]);

    function startEditing(vaccine: Vaccine) {
        setEditingId(vaccine.id);
        setCreating(false);
        setEditData({
            name: vaccine.name,
            vaccinationBooster: vaccine.vaccinationBooster ? new Date(vaccine.vaccinationBooster).toISOString().slice(0, 10) : "",
            type: vaccine.type,
            vaccinationDate: vaccine.vaccinationDate ? new Date(vaccine.vaccinationDate).toISOString().slice(0, 10) : "",
            createdAt: vaccine.createdAt ? new Date(vaccine.createdAt).toISOString().slice(0, 10) : "",
        });
    }

    function cancelEditing() {
        setEditingId(null);
        setCreating(false);
        setEditData({ name: "", vaccinationBooster: "", type: "", vaccinationDate: "", createdAt: "" });
    }

    async function saveVaccine(vaccineId: number) {
        try {
            const updatedVaccine = await updateVaccine(vaccineId, editData);
            setVaccines(vaccines.map(v => v.id === vaccineId ? updatedVaccine : v));
            toast.success("Vaccino aggiornato con successo.");
            cancelEditing();
        } catch (error) {
            console.error(error);
            toast.error("Errore durante l'aggiornamento.");
        }
    }

    async function addVaccine() {
        if (!patient) return;
        try {
            const newVaccine = await createVaccine({ ...editData, patientId: patient.id });
            setVaccines(prev => [newVaccine, ...prev]);
            toast.success("Vaccino creato con successo.");
            cancelEditing();
        } catch (error) {
            console.error(error);
            toast.error("Errore durante la creazione.");
        }
    }

    async function deleteVaccine(vaccineId: number) {
        if (!confirm("Sei sicuro di voler eliminare questo vaccino?")) return;
        try {
            await softDeleteVaccine(vaccineId);
            setVaccines(prev => prev.filter(v => v.id !== vaccineId));
            toast.success("Vaccino eliminato con successo.");
        } catch (error) {
            console.error(error);
            toast.error("Errore durante l'eliminazione.");
        }
    }

    // Campi del form (stessi handler per creazione e modifica)
    const renderFields = (idPrefix: string) => (
        <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
                <Label htmlFor={`${idPrefix}-name`}>Nome</Label>
                <Input id={`${idPrefix}-name`} value={editData.name} onChange={e => setEditData({ ...editData, name: e.target.value })} />
            </div>
            <div className="grid gap-2">
                <Label htmlFor={`${idPrefix}-type`}>Tipo</Label>
                <Input id={`${idPrefix}-type`} value={editData.type} onChange={e => setEditData({ ...editData, type: e.target.value })} />
            </div>
            <div className="grid gap-2">
                <Label htmlFor={`${idPrefix}-date`}>Data Vaccinazione</Label>
                <Input id={`${idPrefix}-date`} type="date" value={editData.vaccinationDate} onChange={e => setEditData({ ...editData, vaccinationDate: e.target.value })} />
            </div>
            <div className="grid gap-2">
                <Label htmlFor={`${idPrefix}-booster`}>Rinnovo</Label>
                <Input id={`${idPrefix}-booster`} type="date" value={editData.vaccinationBooster} onChange={e => setEditData({ ...editData, vaccinationBooster: e.target.value })} />
            </div>
        </div>
    );

    return (
        <div className="space-y-6">
            <PageHeader
                icon={<Syringe />}
                title="Pannello Vaccini"
                description="Gestisci i tuoi vaccini."
                actions={
                    <>
                        <Button variant="outline" onClick={fetchPatientAndVaccines} className="hidden sm:inline-flex">
                            <RefreshCw className={cn(loading && "animate-spin")} />
                            Aggiorna
                        </Button>
                        <Button onClick={() => { setCreating(true); setEditingId(null); setEditData({ name: "", vaccinationBooster: "", type: "", vaccinationDate: "", createdAt: "" }); }}>
                            <Plus /> Nuovo
                        </Button>
                    </>
                }
            />

            <div className="relative sm:max-w-sm">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Cerca per nome o tipo"
                    aria-label="Cerca per nome o tipo"
                    className="pl-9"
                />
            </div>

            {loading ? (
                <div className="surface divide-y overflow-hidden" role="status" aria-label="Caricamento...">
                    {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-4 p-4 sm:p-5">
                            <Skeleton className="size-10 shrink-0 rounded-xl" />
                            <div className="flex-1 space-y-2">
                                <Skeleton className="h-4 w-40 max-w-full" />
                                <Skeleton className="h-3 w-56 max-w-full" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <>
                    {creating && (
                        <div className="surface space-y-5 p-5 animate-in fade-in slide-in-from-top-2 sm:p-6">
                            <div className="flex items-center gap-3">
                                <IconBadge tone="success" size="sm">
                                    <Plus />
                                </IconBadge>
                                <h3 className="text-base font-semibold text-foreground">Nuovo vaccino</h3>
                            </div>
                            {renderFields("new-vaccine")}
                            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                                <Button variant="outline" onClick={cancelEditing}>
                                    <X /> Annulla
                                </Button>
                                <Button onClick={addVaccine}>
                                    <Save /> Salva
                                </Button>
                            </div>
                        </div>
                    )}

                    {filtered.length === 0 ? (
                        <EmptyState icon={<Syringe />} title="Nessun vaccino trovato." />
                    ) : (
                        <ul className="surface divide-y overflow-hidden">
                            {filtered.map(v => (
                                <li key={v.id} className="p-4 transition-colors hover:bg-muted/40 sm:p-5">
                                    {editingId === v.id ? (
                                        <div className="space-y-4">
                                            {renderFields(`vaccine-${v.id}`)}
                                            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                                                <Button variant="outline" onClick={cancelEditing}>
                                                    <X /> Annulla
                                                </Button>
                                                <Button onClick={() => saveVaccine(v.id)}>
                                                    <Save /> Salva
                                                </Button>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex items-start gap-4">
                                            <IconBadge tone="info">
                                                <Syringe />
                                            </IconBadge>
                                            <div className="min-w-0 flex-1 space-y-1.5">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <p className="font-semibold text-foreground">{v.name}</p>
                                                    {v.type && (
                                                        <Badge variant="outline" className="rounded-full border-transparent bg-muted px-2.5 text-muted-foreground">
                                                            {v.type}
                                                        </Badge>
                                                    )}
                                                </div>
                                                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                                                    <span className="flex items-center gap-1.5">
                                                        <CalendarDays className="size-4" />
                                                        Vaccinazione: {v.vaccinationDate ? new Date(v.vaccinationDate).toLocaleDateString() : "-"}
                                                    </span>
                                                    <span className="flex items-center gap-1.5">
                                                        <CalendarClock className="size-4" />
                                                        Rinnovo: {v.vaccinationBooster ? new Date(v.vaccinationBooster).toLocaleDateString() : "-"}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="flex shrink-0 gap-1">
                                                <Button variant="ghost" size="icon" onClick={() => startEditing(v)} aria-label="Modifica" title="Modifica">
                                                    <Pencil />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => deleteVaccine(v.id)}
                                                    aria-label="Elimina"
                                                    title="Elimina"
                                                    className="text-destructive hover:bg-destructive/10 hover:text-destructive dark:hover:bg-destructive/15"
                                                >
                                                    <Trash2 />
                                                </Button>
                                            </div>
                                        </div>
                                    )}
                                </li>
                            ))}
                        </ul>
                    )}
                </>
            )}
        </div>
    );
}
