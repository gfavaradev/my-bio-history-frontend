'use client';

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Patient, Allergy, Vaccine, Diagnosis, Care, MedicalRecord } from "@/Types/Types";
import { ClipboardClock, PillBottle, Syringe, Upload, Activity, LayoutDashboard, Repeat, CalendarCheck, Stethoscope } from "lucide-react";
import { getMyMedicalRecord } from "@/lib/api/medicalRecord";
import { EmptyState, IconBadge, PageHeader, StatCard } from "@/components/dashboard/primitives";

interface PatientHomeProps {
    patient: Patient | null;
    setMainArea: (area: any) => void;
}

export default function PatientHome({ patient, setMainArea }: PatientHomeProps) {
    const [medicalRecord, setMedicalRecord] = useState<MedicalRecord | null>(null);

    // Prima veniva chiamato /medicalRecords/patient/{medicalRecordId}, ma quell'endpoint vuole l'id
    // del PAZIENTE: con id diversi arrivava la cartella sbagliata (bloccata dal backend) o nessuna.
    useEffect(() => {
        if (patient?.id) {
            getMyMedicalRecord()
                .then(setMedicalRecord)
                .catch(console.error);
        }
    }, [patient?.id]);

    if (!patient) return null;

    const allergies = medicalRecord?.allergies || patient.medicalRecord?.allergies || patient.allergies || [];
    const vaccines = medicalRecord?.vaccines || patient.medicalRecord?.vaccines || patient.vaccines || [];
    const upload = medicalRecord?.upload || patient.medicalRecord?.upload || patient.upload || [];
    const diagnoses = medicalRecord?.diagnosis || patient.medicalRecord?.diagnosis || [];
    const cares = medicalRecord?.cares || patient.medicalRecord?.cares || [];

    // Ultima diagnosi (la più recente per data di creazione)
    const latestDiagnosis = diagnoses.length > 0
        ? [...diagnoses].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0]
        : null;

    // Terapie attive (associate all'ultima diagnosi o tutte se non c'è collegamento)
    const activeCares = cares.filter((c: Care) => !c.softDeleted);

    return (
        <div className="space-y-6">
            <PageHeader
                icon={<LayoutDashboard />}
                title="La mia Cartella Clinica"
                description={`Benvenuto ${patient.firstName}, ecco un riepilogo della tua situazione clinica.`}
            />

            {/* Riepilogo numerico */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    icon={<PillBottle />}
                    tone="destructive"
                    label="Allergie"
                    value={allergies?.length || 0}
                    hint={allergies?.slice(0, 2).map(a => a.allergen).join(", ") || undefined}
                    onClick={() => setMainArea("allergy")}
                />
                <StatCard
                    icon={<Syringe />}
                    tone="primary"
                    label="Vaccini"
                    value={vaccines?.length || 0}
                    hint={vaccines?.slice(0, 2).map(v => v.name).join(", ") || undefined}
                    onClick={() => setMainArea("vaccini")}
                />
                <StatCard
                    icon={<Upload />}
                    tone="success"
                    label="Documenti"
                    value={upload?.length || 0}
                    hint={upload?.slice(0, 2).map(d => d.name).join(", ") || undefined}
                    onClick={() => setMainArea("documenti")}
                />
                <StatCard
                    icon={<Activity />}
                    tone="info"
                    label="Diagnosi"
                    value={diagnoses.length}
                    hint={latestDiagnosis?.pathologyName}
                />
            </div>

            {/* In Evidenza: Diagnosi e Terapie */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <Card className="gap-5">
                    <CardHeader className="flex flex-row items-center gap-3">
                        <IconBadge tone="info">
                            <Activity />
                        </IconBadge>
                        <div className="min-w-0 space-y-0.5">
                            <CardTitle className="text-base">Diagnosi Recenti</CardTitle>
                            {diagnoses.length > 1 && (
                                <CardDescription className="text-xs">Totale diagnosi: {diagnoses.length}</CardDescription>
                            )}
                        </div>
                    </CardHeader>
                    <CardContent>
                        {latestDiagnosis ? (
                            <div className="space-y-1.5 rounded-xl border bg-muted/40 p-3">
                                <div className="flex items-start justify-between gap-3">
                                    <span className="text-sm font-semibold text-foreground">{latestDiagnosis.pathologyName}</span>
                                    <span className="shrink-0 text-xs font-medium text-muted-foreground">{new Date(latestDiagnosis.createdAt).toLocaleDateString()}</span>
                                </div>
                                <p className="line-clamp-2 text-sm text-muted-foreground">{latestDiagnosis.description}</p>
                                {latestDiagnosis.doctor && (
                                    <p className="flex items-center gap-1.5 pt-1 text-xs font-medium text-info">
                                        <Stethoscope className="size-3.5" />
                                        Dr. {latestDiagnosis.doctor.lastName} {latestDiagnosis.doctor.firstName}
                                    </p>
                                )}
                            </div>
                        ) : (
                            <EmptyState icon={<Activity />} title="Nessuna diagnosi registrata" className="py-8" />
                        )}
                    </CardContent>
                </Card>

                <Card className="gap-5">
                    <CardHeader className="flex flex-row items-center gap-3">
                        <IconBadge tone="warning">
                            <ClipboardClock />
                        </IconBadge>
                        <CardTitle className="text-base">Terapie in Corso</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {activeCares.length > 0 ? (
                                activeCares.slice(0, 3).map((c: Care) => {
                                    // Calcola data fine dalla diagnosi associata + durata giorni
                                    const linkedDiagnosis = diagnoses.find((d: Diagnosis) => d.id === c.diagnosisId);
                                    const startDate = linkedDiagnosis ? new Date(linkedDiagnosis.createdAt) : null;
                                    const endDate = startDate && c.durationDays
                                        ? new Date(startDate.getTime() + Number(c.durationDays) * 86400000)
                                        : null;

                                    return (
                                        <div key={c.id} className="space-y-1.5 rounded-xl border bg-muted/40 p-3">
                                            <div className="flex items-start justify-between gap-3">
                                                <span className="text-sm font-semibold text-foreground">{c.description}</span>
                                                <Badge
                                                    variant="outline"
                                                    className="rounded-full border-transparent bg-warning/18 text-warning-foreground dark:text-warning"
                                                >
                                                    {c.durationDays} gg
                                                </Badge>
                                            </div>
                                            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                                <Repeat className="size-3.5" />
                                                Frequenza: {c.dailyFrequency} volte al giorno
                                            </p>
                                            {endDate && (
                                                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                                    <CalendarCheck className="size-3.5" />
                                                    Fine terapia: {endDate.toLocaleDateString()}
                                                </p>
                                            )}
                                        </div>
                                    );
                                })
                            ) : (
                                <EmptyState icon={<ClipboardClock />} title="Nessuna terapia attiva" className="py-8" />
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
