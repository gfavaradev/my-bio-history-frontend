"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Pencil, Save, X, Plus, Trash2, PillBottle, RefreshCw, Search } from "lucide-react";
import { getCurrentPatient } from "@/lib/api/patient";
import { getAllergiesByPatientId, createAllergy, updateAllergy, softDeleteAllergy } from "@/lib/api/allergy";
import { Allergy, Patient, Severity } from "@/Types/Types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { EmptyState, IconBadge, PageHeader } from "@/components/dashboard/primitives";
import { cn } from "@/lib/utils";

/* Presentazione della severità: grave → destructive, moderata → warning, lieve → success */
const severityStyles: Record<string, { label: string; tone: "destructive" | "warning" | "success"; badge: string }> = {
    GRAVE: { label: "Grave", tone: "destructive", badge: "bg-destructive/10 text-destructive" },
    MODERATA: { label: "Moderata", tone: "warning", badge: "bg-warning/18 text-warning-foreground dark:text-warning" },
    LIEVE: { label: "Lieve", tone: "success", badge: "bg-success/12 text-success" },
};

function SeverityBadge({ severity }: { severity: Severity | string }) {
    const style = severityStyles[severity];
    return (
        <Badge
            variant="outline"
            className={cn("rounded-full border-transparent px-2.5", style ? style.badge : "bg-muted text-muted-foreground")}
        >
            {style ? style.label : severity}
        </Badge>
    );
}

export default function AllergyPage() {
    const [patient, setPatient] = useState<Patient | null>(null);
    const [allergies, setAllergies] = useState<Allergy[]>([]);
    const [loading, setLoading] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [creating, setCreating] = useState(false);
    const [search, setSearch] = useState("");
    const [editData, setEditData] = useState<{
        allergen: string;
        reaction: string;
        severity: Severity;
        note: string;
    }>({
        allergen: "",
        reaction: "",
        severity: Severity.LIEVE,
        note: ""
    });

    useEffect(() => {
        fetchPatientAndAllergies();
    }, []);

    async function fetchPatientAndAllergies() {
        setLoading(true);
        try {
            const currentPatient = await getCurrentPatient();
            setPatient(currentPatient);
            const data = await getAllergiesByPatientId(currentPatient.id);
            setAllergies(data);
        } catch (err) {
            console.error(err);
            toast.error("Errore nel caricamento delle allergie");
        } finally {
            setLoading(false);
        }
    }

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return allergies;
        return allergies.filter(u =>
            u.allergen.toLowerCase().includes(q) || u.reaction.toLowerCase().includes(q)
        );
    }, [allergies, search]);

    function startEditing(allergy: Allergy) {
        setEditingId(allergy.id);
        setEditData({
            allergen: allergy.allergen,
            reaction: allergy.reaction,
            severity: allergy.severity,
            note: allergy.note || ""
        });
    }

    function cancelEditing() {
        setEditingId(null);
        setCreating(false);
        setEditData({ allergen: "", reaction: "", severity: Severity.LIEVE, note: "" });
    }

    async function saveAllergy(id: number) {
        try {
            const updatedAllergy = await updateAllergy(id, editData);
            setAllergies(prev => prev.map(u => (u.id === id ? { ...u, ...updatedAllergy } : u)));
            toast.success("Allergia aggiornata");
            cancelEditing();
        } catch (err) {
            console.error(err);
            toast.error("Errore di rete");
        }
    }

    async function addAllergy() {
        if (!patient) return;
        try {
            const newAllergy = await createAllergy({ ...editData, patientId: patient.id });
            setAllergies(prev => [newAllergy, ...prev]);
            toast.success("Allergia aggiunta");
            cancelEditing();
        } catch (err) {
            console.error(err);
            toast.error("Errore nell'aggiunta dell'allergia");
        }
    }

    async function deleteAllergy(id: number) {
        if (!confirm("Sei sicuro di voler eliminare questa allergia?")) return;
        try {
            await softDeleteAllergy(id);
            setAllergies(prev => prev.filter(a => a.id !== id));
            toast.success("Allergia eliminata");
        } catch (err) {
            console.error(err);
            toast.error("Errore nell'eliminazione");
        }
    }

    // Campi del form (stessi handler per creazione e modifica)
    const renderFields = (idPrefix: string) => (
        <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
                <Label htmlFor={`${idPrefix}-allergen`}>Allergene</Label>
                <Input id={`${idPrefix}-allergen`} value={editData.allergen} onChange={e => setEditData({ ...editData, allergen: e.target.value })} />
            </div>
            <div className="grid gap-2">
                <Label htmlFor={`${idPrefix}-reaction`}>Reazione</Label>
                <Input id={`${idPrefix}-reaction`} value={editData.reaction} onChange={e => setEditData({ ...editData, reaction: e.target.value })} />
            </div>
            <div className="grid gap-2">
                <Label htmlFor={`${idPrefix}-severity`}>Gravità</Label>
                <Select value={editData.severity} onValueChange={value => setEditData({ ...editData, severity: value as Severity })}>
                    <SelectTrigger id={`${idPrefix}-severity`} className="w-full rounded-lg bg-card data-[size=default]:h-10">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="LIEVE">LIEVE</SelectItem>
                        <SelectItem value="MODERATA">MODERATA</SelectItem>
                        <SelectItem value="GRAVE">GRAVE</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="grid gap-2">
                <Label htmlFor={`${idPrefix}-note`}>Note</Label>
                <Input id={`${idPrefix}-note`} value={editData.note} onChange={e => setEditData({ ...editData, note: e.target.value })} />
            </div>
        </div>
    );

    return (
        <div className="space-y-6">
            <PageHeader
                icon={<PillBottle />}
                title="Pannello Allergie"
                description="Gestisci le tue allergie."
                actions={
                    <>
                        <Button variant="outline" onClick={fetchPatientAndAllergies} className="hidden sm:inline-flex">
                            <RefreshCw className={cn(loading && "animate-spin")} />
                            Aggiorna
                        </Button>
                        <Button onClick={() => { setCreating(true); setEditingId(null); setEditData({ allergen: "", reaction: "", severity: Severity.LIEVE, note: "" }); }}>
                            <Plus /> Nuova
                        </Button>
                    </>
                }
            />

            <div className="relative sm:max-w-sm">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Cerca per allergene o reazione"
                    aria-label="Cerca per allergene o reazione"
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
                                <h3 className="text-base font-semibold text-foreground">Nuova allergia</h3>
                            </div>
                            {renderFields("new-allergy")}
                            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                                <Button variant="outline" onClick={cancelEditing}>
                                    <X /> Annulla
                                </Button>
                                <Button onClick={addAllergy}>
                                    <Save /> Salva
                                </Button>
                            </div>
                        </div>
                    )}

                    {filtered.length === 0 ? (
                        <EmptyState icon={<PillBottle />} title="Nessuna allergia trovata." />
                    ) : (
                        <ul className="surface divide-y overflow-hidden">
                            {filtered.map(u => (
                                <li key={u.id} className="p-4 transition-colors hover:bg-muted/40 sm:p-5">
                                    {editingId === u.id ? (
                                        <div className="space-y-4">
                                            {renderFields(`allergy-${u.id}`)}
                                            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                                                <Button variant="outline" onClick={cancelEditing}>
                                                    <X /> Annulla
                                                </Button>
                                                <Button onClick={() => saveAllergy(u.id)}>
                                                    <Save /> Salva
                                                </Button>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex items-start gap-4">
                                            <IconBadge tone={severityStyles[u.severity]?.tone ?? "muted"}>
                                                <PillBottle />
                                            </IconBadge>
                                            <div className="min-w-0 flex-1 space-y-1">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <p className="font-semibold text-foreground">{u.allergen}</p>
                                                    <SeverityBadge severity={u.severity} />
                                                </div>
                                                <p className="text-sm text-muted-foreground">
                                                    <span className="font-medium text-foreground/80">Reazione:</span> {u.reaction}
                                                </p>
                                                <p className="text-sm text-muted-foreground">
                                                    <span className="font-medium text-foreground/80">Note:</span> {u.note || "-"}
                                                </p>
                                            </div>
                                            <div className="flex shrink-0 gap-1">
                                                <Button variant="ghost" size="icon" onClick={() => startEditing(u)} aria-label="Modifica" title="Modifica">
                                                    <Pencil />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => deleteAllergy(u.id)}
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
