import { CalendarClock, Clock, Eye, Pencil, Pill, Plus, Stethoscope, Trash2, User } from "lucide-react";
import { useState } from "react";
import { Care, Diagnosis, Patient } from "@/Types/Types";
import DoctorCareAddModal from "./DoctorCareAddModal";
import DoctorCareUpdateModal from "./DoctorCareUpdateModal";
import DoctorCareRemoveModal from "./DoctorCareRemoveModal";
import DoctorCareReadModal from "./DoctorCareReatModal";
import { EmptyState, IconBadge } from "@/components/dashboard/primitives";
import { Button } from "@/components/ui/button";
import { ClinicalListItem, ClinicalListToolbar, ClinicalMeta, RowAction, StatusPill } from "../ui/ClinicalList";

type DoctorCareListProps = {
  cares: Care[];
  diagnoses:Diagnosis[]
  selectedPatient?: Patient;
  onCaresChange: () => void;
};
export default function DoctorCareList({ cares,diagnoses, selectedPatient, onCaresChange }: DoctorCareListProps) {
  const [readModal, setReadModal] = useState<boolean>(false);
  const [addModal, setAddModal] = useState<boolean>(false);
  const [updateModal, setUpdateModal] = useState<boolean>(false);
  const [removeModal, setRemoveModal] = useState<boolean>(false);
  const [selectedCare, setSelectedCare] = useState<Care | null>();

  return (
    <div className="space-y-4">
      {cares.length > 0 && (
        <ClinicalListToolbar count={cares.length} addLabel="Aggiungi terapia" onAdd={() => setAddModal(true)} />
      )}
      {addModal && selectedPatient && (
        <DoctorCareAddModal diagnoses={diagnoses} selectedPatient={selectedPatient} setAddModal={setAddModal} onCaresChange={onCaresChange} />
      )}
      {updateModal && selectedPatient && selectedCare && (
        <DoctorCareUpdateModal
          selectedCare={selectedCare}
          diagnoses={diagnoses}
          setUpdateModal={setUpdateModal}
          onCareChange={onCaresChange}
        />
      )}
      {removeModal && selectedPatient && selectedCare && (
        <DoctorCareRemoveModal
          selectedCare={selectedCare}
          setRemoveModal={setRemoveModal}
          onCareChange={onCaresChange}
        />
      )}
      {readModal && selectedCare && selectedPatient &&<DoctorCareReadModal selectedPatient={selectedPatient} selectedCare={selectedCare} setReadModal={setReadModal} />}

      {cares.length === 0 ? (
        <EmptyState
          icon={<Pill />}
          title="Nessuna terapia registrata"
          description="Le terapie prescritte al paziente compariranno qui."
          action={
            <Button type="button" size="sm" onClick={() => setAddModal(true)}>
              <Plus />
              Aggiungi terapia
            </Button>
          }
        />
      ) : (
        <ul className="space-y-3">
          {cares
            .sort((a, b) => a.id - b.id)
            .map((care: Care) => {
              // Solo per la visualizzazione della diagnosi associata (stesso criterio della modale di modifica).
              const diagnosis =
                diagnoses.find((d) => d.cares?.some((c) => c.id === care.id)) ??
                diagnoses.find((d) => d.id === care.diagnosisId);
              return (
                <ClinicalListItem
                  key={care.id}
                  icon={
                    <IconBadge tone="success">
                      <Pill />
                    </IconBadge>
                  }
                  title={<span className="line-clamp-2">{care.description}</span>}
                  badge={
                    diagnosis && (
                      <StatusPill tone="primary">
                        <Stethoscope className="size-3" aria-hidden="true" />
                        {diagnosis.pathologyName}
                      </StatusPill>
                    )
                  }
                  meta={
                    <>
                      <ClinicalMeta icon={Clock}>Frequenza giornaliera: {care.dailyFrequency}x</ClinicalMeta>
                      <ClinicalMeta icon={CalendarClock}>Durata: {care.durationDays} giorni</ClinicalMeta>
                      {care.doctor && (
                        <ClinicalMeta icon={User}>
                          Dott. {care.doctor.firstName} {care.doctor.lastName}
                        </ClinicalMeta>
                      )}
                    </>
                  }
                  actions={
                    <>
                      <RowAction
                        label="Dettagli terapia"
                        onClick={() => {
                          if (!care) return;
                          setSelectedCare(care);
                          setReadModal(true);
                        }}
                      >
                        <Eye />
                      </RowAction>
                      <RowAction
                        label="Modifica terapia"
                        onClick={() => {
                          setSelectedCare(care);
                          setUpdateModal(true);
                        }}
                      >
                        <Pencil />
                      </RowAction>
                      <RowAction
                        label="Elimina terapia"
                        danger
                        onClick={() => {
                          setSelectedCare(care);
                          setRemoveModal(true);
                        }}
                      >
                        <Trash2 />
                      </RowAction>
                    </>
                  }
                />
              );
            })}
        </ul>
      )}
    </div>
  );
}
