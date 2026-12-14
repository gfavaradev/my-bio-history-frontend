import { Diagnosis, Patient } from "@/Types/Types";
import { Calendar, Pencil, Pill, Plus, Stethoscope, Trash2, User } from "lucide-react";
import { useState } from "react";
import DoctorDiagnosisAddModal from "./DoctorDiagnosisAddModal";
import DoctorDiagnosisUpdateModal from "./DoctorDiagnosisUpdateModal";
import DoctorDiagnosisRemoveModal from "./DoctorDiagnosisRemoveModal";
import { EmptyState, IconBadge } from "@/components/dashboard/primitives";
import { Button } from "@/components/ui/button";
import {
  ClinicalListItem,
  ClinicalListToolbar,
  ClinicalMeta,
  RowAction,
  StatusPill,
  formatClinicalDate,
} from "../ui/ClinicalList";

type DoctorDiagnosisListProps = {
  diagnoses: Diagnosis[];
  selectedPatient?: Patient;
  onDiagnosisChange: () => void;
};

export default function DoctorDiagnosisList({
  diagnoses,
  selectedPatient,
  onDiagnosisChange,
}: DoctorDiagnosisListProps) {
  const [addModal, setAddModal] = useState(false);
  const [updateModal, setUpdateModal] = useState(false);
  const [removeModal, setRemoveModal] = useState(false);
  const [selectedDiagnosis, setSelectedDiagnosis] = useState<Diagnosis | null>(null);

  return (
    <div className="space-y-4">
      {diagnoses.length > 0 && (
        <ClinicalListToolbar count={diagnoses.length} addLabel="Aggiungi diagnosi" onAdd={() => setAddModal(true)} />
      )}

      {addModal && selectedPatient && (
        <DoctorDiagnosisAddModal
          selectedPatient={selectedPatient}
          setAddModal={setAddModal}
          onDiagnosisChange={onDiagnosisChange}
        />
      )}
      {updateModal && selectedDiagnosis && (
        <DoctorDiagnosisUpdateModal
          selectedDiagnosis={selectedDiagnosis}
          setUpdateModal={setUpdateModal}
          onDiagnosisChange={onDiagnosisChange}
        />
      )}
      {removeModal && selectedDiagnosis && (
        <DoctorDiagnosisRemoveModal
          selectedDiagnosis={selectedDiagnosis}
          setRemoveModal={setRemoveModal}
          onDiagnosisChange={onDiagnosisChange}
        />
      )}

      {diagnoses.length === 0 ? (
        <EmptyState
          icon={<Stethoscope />}
          title="Nessuna diagnosi registrata"
          description="Le diagnosi del paziente compariranno qui."
          action={
            <Button type="button" size="sm" onClick={() => setAddModal(true)}>
              <Plus />
              Aggiungi diagnosi
            </Button>
          }
        />
      ) : (
        <ul className="space-y-3">
          {diagnoses
            .sort((a, b) => a.id - b.id)
            .map((diagnosis) => {
              const caresCount = diagnosis.cares?.length ?? 0;
              return (
                <ClinicalListItem
                  key={diagnosis.id}
                  icon={
                    <IconBadge tone="primary">
                      <Stethoscope />
                    </IconBadge>
                  }
                  title={diagnosis.pathologyName}
                  badge={
                    caresCount > 0 && (
                      <StatusPill tone="success">
                        <Pill className="size-3" aria-hidden="true" />
                        {caresCount} {caresCount === 1 ? "terapia" : "terapie"}
                      </StatusPill>
                    )
                  }
                  description={diagnosis.description}
                  meta={
                    (diagnosis.createdAt || diagnosis.doctor) && (
                      <>
                        {diagnosis.createdAt && (
                          <ClinicalMeta icon={Calendar}>{formatClinicalDate(diagnosis.createdAt)}</ClinicalMeta>
                        )}
                        {diagnosis.doctor && (
                          <ClinicalMeta icon={User}>
                            Dott. {diagnosis.doctor.firstName} {diagnosis.doctor.lastName}
                          </ClinicalMeta>
                        )}
                      </>
                    )
                  }
                  actions={
                    <>
                      <RowAction
                        label="Modifica diagnosi"
                        onClick={() => {
                          setSelectedDiagnosis(diagnosis);
                          setUpdateModal(true);
                        }}
                      >
                        <Pencil />
                      </RowAction>
                      <RowAction
                        label="Elimina diagnosi"
                        danger
                        onClick={() => {
                          setSelectedDiagnosis(diagnosis);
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
