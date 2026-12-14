import { useState } from "react";

import { Calendar, CalendarClock, Pencil, Plus, Syringe, Trash2, User } from "lucide-react";
import { Patient, Vaccine } from "@/Types/Types";
import DoctorVaccinesPatientAdd from "./DoctorVaccinesAddModal";
import DoctorVaccinesUpdateModal from "./DoctorVaccinesUpdateModal";
import DoctorVaccineRemoveModal from "./DoctorVaccineRemoveModal";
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

export default function DoctorVaccinesList({
  vaccines,
  selectedPatient,
  onVaccineChange,
}: {
  vaccines: Vaccine[];
  selectedPatient?: Patient;
  onVaccineChange: () => void;
}) {
  const [selectedVaccine, setSelectedVaccine] = useState<Vaccine>();

  const [addModal, setAddModal] = useState<boolean>(false);
  const [updateVaccineModal, setUpdateVaccineModal] = useState<boolean>(false);
  const [removeVaccineModal, setRemoveVaccineModal] = useState<boolean>(false);

  console.log(selectedVaccine, "testing");
  return (
    <div className="space-y-4">
      {vaccines.length > 0 && (
        <ClinicalListToolbar count={vaccines.length} addLabel="Aggiungi vaccino" onAdd={() => setAddModal(true)} />
      )}
      {addModal && <DoctorVaccinesPatientAdd selectedPatient={selectedPatient} setModal={setAddModal} onVaccineChange={onVaccineChange} />}
      {updateVaccineModal && selectedVaccine && (
        <DoctorVaccinesUpdateModal
          onVaccineChange={onVaccineChange}
          selectedVaccine={selectedVaccine}
          setUpdateVaccineModal={setUpdateVaccineModal}
        />
      )}
      {removeVaccineModal && selectedVaccine && (
        <DoctorVaccineRemoveModal
          onVaccineChange={onVaccineChange}
          selectedVaccine={selectedVaccine}
          setRemoveModal={setRemoveVaccineModal}
        />
      )}

      {vaccines.length === 0 ? (
        <EmptyState
          icon={<Syringe />}
          title="Nessun vaccino registrato"
          description="Le vaccinazioni del paziente compariranno qui."
          action={
            <Button type="button" size="sm" onClick={() => setAddModal(true)}>
              <Plus />
              Aggiungi vaccino
            </Button>
          }
        />
      ) : (
        <ul className="space-y-3">
          {vaccines
            .sort((a, b) => a.id - b.id)
            .map((vaccine: Vaccine) => (
              <ClinicalListItem
                key={vaccine.id}
                icon={
                  <IconBadge tone="info">
                    <Syringe />
                  </IconBadge>
                }
                title={vaccine.name}
                badge={vaccine.type && <StatusPill tone="info">{vaccine.type}</StatusPill>}
                meta={
                  <>
                    <ClinicalMeta icon={Calendar}>
                      Somministrato il {formatClinicalDate(vaccine.vaccinationDate)}
                    </ClinicalMeta>
                    <ClinicalMeta icon={CalendarClock}>
                      Richiamo per il {formatClinicalDate(vaccine.vaccinationBooster)}
                    </ClinicalMeta>
                    {vaccine.doctor && (
                      <ClinicalMeta icon={User}>
                        Dott. {vaccine.doctor.firstName} {vaccine.doctor.lastName}
                      </ClinicalMeta>
                    )}
                  </>
                }
                actions={
                  <>
                    <RowAction
                      label="Modifica vaccino"
                      onClick={() => {
                        setSelectedVaccine(vaccine);
                        setUpdateVaccineModal(true);
                      }}
                    >
                      <Pencil />
                    </RowAction>
                    <RowAction
                      label="Elimina vaccino"
                      danger
                      onClick={() => {
                        setSelectedVaccine(vaccine);
                        setRemoveVaccineModal(true);
                      }}
                    >
                      <Trash2 />
                    </RowAction>
                  </>
                }
              />
            ))}
        </ul>
      )}
    </div>
  );
}
