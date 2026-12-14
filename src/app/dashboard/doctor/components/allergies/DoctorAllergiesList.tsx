import { Allergy, Patient, Severity } from "@/Types/Types";
import { motion } from "framer-motion";
import { Calendar, Eye, EyeOff, Pencil, Plus, ShieldAlert, Trash2, User } from "lucide-react";
import { useState } from "react";
import DoctorAllergiesPatientAdd from "./DoctorAllergiesAddModal";
import DoctorAllergiesRemoveModal from "./DoctorAllergiesRemoveModal";
import DoctorAllergiesUpdateModal from "./DoctorAllergiesUpdateModal";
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

const severityPill: Record<Severity, { label: string; tone: "destructive" | "warning" | "success" }> = {
  [Severity.GRAVE]: { label: "Grave", tone: "destructive" },
  [Severity.MODERATA]: { label: "Moderata", tone: "warning" },
  [Severity.LIEVE]: { label: "Lieve", tone: "success" },
};

type DoctorAllergiesListProps = {
  allergies: Allergy[];
  selectedPatient?: Patient;
  onAllergyChanged: () => void;
};
export default function DoctorAllergiesList({
  allergies,
  selectedPatient,
  onAllergyChanged,
}: DoctorAllergiesListProps) {
  const [openNoteId, setOpenNoteId] = useState<number | null>(null);
  const [addModal, setAddModal] = useState<boolean>(false);
  const [updateModal, setUpdateModal] = useState<boolean>(false);
  const [removeModal, setRemoveModal] = useState<boolean>(false);
  const [selectedAllergy, setSelectedAllergy] = useState<Allergy>();

  return (
    <div className="space-y-4">
      {allergies.length > 0 && (
        <ClinicalListToolbar count={allergies.length} addLabel="Aggiungi allergia" onAdd={() => setAddModal(true)} />
      )}
      {addModal && (
        <DoctorAllergiesPatientAdd
          onAllergyChange={onAllergyChanged}
          selectedPatient={selectedPatient}
          setAddModal={setAddModal}
        />
      )}

      {allergies.length === 0 ? (
        <EmptyState
          icon={<ShieldAlert />}
          title="Nessuna allergia registrata"
          description="Le allergie del paziente compariranno qui."
          action={
            <Button type="button" size="sm" onClick={() => setAddModal(true)}>
              <Plus />
              Aggiungi allergia
            </Button>
          }
        />
      ) : (
        <ul className="space-y-3">
          {allergies
            .sort((val1, val2) => val1.id - val2.id)
            .map((allergy: Allergy) => {
              const severity = allergy.severity ? severityPill[allergy.severity] : undefined;
              const noteOpen = openNoteId === allergy.id;
              return (
                <ClinicalListItem
                  key={allergy.id}
                  icon={
                    <IconBadge tone="destructive">
                      <ShieldAlert />
                    </IconBadge>
                  }
                  title={allergy.allergen}
                  badge={severity && <StatusPill tone={severity.tone}>{severity.label}</StatusPill>}
                  description={allergy.reaction}
                  meta={
                    (allergy.startDate || allergy.doctor) && (
                      <>
                        {allergy.startDate && (
                          <ClinicalMeta icon={Calendar}>Dal {formatClinicalDate(allergy.startDate)}</ClinicalMeta>
                        )}
                        {allergy.doctor && (
                          <ClinicalMeta icon={User}>
                            Dott. {allergy.doctor.firstName} {allergy.doctor.lastName}
                          </ClinicalMeta>
                        )}
                      </>
                    )
                  }
                  actions={
                    <>
                      <RowAction
                        label={noteOpen ? "Nascondi note" : "Mostra note"}
                        aria-expanded={noteOpen}
                        className={noteOpen ? "bg-accent text-accent-foreground" : undefined}
                        onClick={() => setOpenNoteId(openNoteId === allergy.id ? null : allergy.id)}
                      >
                        {noteOpen ? <EyeOff /> : <Eye />}
                      </RowAction>
                      <RowAction
                        label="Modifica allergia"
                        onClick={() => {
                          setSelectedAllergy(allergy);
                          setUpdateModal(true);
                        }}
                      >
                        <Pencil />
                      </RowAction>
                      <RowAction
                        label="Elimina allergia"
                        danger
                        onClick={() => {
                          setSelectedAllergy(allergy);
                          setRemoveModal(true);
                        }}
                      >
                        <Trash2 />
                      </RowAction>
                    </>
                  }
                >
                  {noteOpen && (
                    <motion.div
                      className="pt-2"
                      initial={{ opacity: 0 }}
                      animate={{
                        transition: { duration: 0.2 },

                        opacity: 1,
                      }}
                    >
                      <div className="rounded-lg bg-muted/50 px-3 py-2">
                        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Note</p>
                        <p className="mt-1 text-sm break-words whitespace-pre-wrap text-foreground">
                          {allergy.note || "Nessuna nota"}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {selectedAllergy?.id === allergy.id && removeModal && (
                    <DoctorAllergiesRemoveModal
                      onAllergyChange={onAllergyChanged}
                      selectedAllergy={selectedAllergy}
                      setRemoveModal={setRemoveModal}
                    />
                  )}
                  {selectedAllergy?.id === allergy.id && updateModal && selectedPatient && (
                    <DoctorAllergiesUpdateModal
                      onAllergyChange={onAllergyChanged}
                      selectedAllergy={selectedAllergy}
                      setUpdateModal={setUpdateModal}
                    />
                  )}
                </ClinicalListItem>
              );
            })}
        </ul>
      )}
    </div>
  );
}
