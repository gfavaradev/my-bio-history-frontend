'use client';

import React, { useState, useEffect } from "react";
import { Doctor } from "@/Types/Types";
import { getMyDoctors } from "@/lib/api/patient";
import { Stethoscope } from "lucide-react";
import { EmptyState, PageHeader } from "@/components/dashboard/primitives";
import { DoctorCard, DoctorCardSkeleton } from "./DoctorCard";

export default function VisitedDoctors() {
    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchVisitedDoctors = async () => {
            try {
                const data = await getMyDoctors();
                setDoctors(data);
            } catch (error) {
                console.error("Errore nel caricamento dei dottori visitati:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchVisitedDoctors();
    }, []);

    return (
        <div className="space-y-6">
            <PageHeader
                icon={<Stethoscope />}
                title="I Miei Dottori"
                description="Elenco dei medici con cui hai effettuato visite."
            />

            {loading ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3" role="status" aria-label="Caricamento in corso...">
                    {Array.from({ length: 3 }).map((_, i) => (
                        <DoctorCardSkeleton key={i} />
                    ))}
                </div>
            ) : doctors.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {doctors.map((doctor) => (
                        <DoctorCard key={doctor.id} doctor={doctor} showPhone />
                    ))}
                </div>
            ) : (
                <EmptyState icon={<Stethoscope />} title="Nessun dottore registrato tra le tue visite" />
            )}
        </div>
    );
}
