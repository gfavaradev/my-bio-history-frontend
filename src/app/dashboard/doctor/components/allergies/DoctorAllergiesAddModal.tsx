import { Patient, AllergyPayload, AllergyFormData, Severity } from "@/Types/Types";
import Select from "../ui/DoctorSelect";
import { FormEvent, useState } from "react";
import { createAllergyByDoctor } from "@/lib/api/doctor";
import { useDoctor } from "../shared/DoctorProvider";
import ModalBaseLayout from "../ui/ModalBaseLayout";
import { Button } from "@/components/ui/button";
import DoctorModalInput from "../ui/DoctorModalInput";
import DoctorModalInputTextArea from "../ui/DoctorModalInputTextArea";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { ModalFooter } from "../ui/ClinicalList";

type AllergiespatientAddprops = {
  selectedPatient?: Patient;
  setAddModal: (v: boolean) => void;
  onAllergyChange:()=>void
};

export default function DoctorAllergiesAddModal({ selectedPatient, setAddModal,onAllergyChange }: AllergiespatientAddprops) {
  const options = [
    { value: Severity.LIEVE, label: "Lieve" },
    { value: Severity.MODERATA, label: "Media" },
    { value: Severity.GRAVE, label: "Grave" },
  ] as const;

  const [data, setData] = useState<AllergyFormData>({
    allergen: "",
    reaction: "",
    note: "",
    startDate: new Date(),
    severity: Severity.LIEVE,
  });

  const selected = options.find((option) => option.value === data.severity) ?? null;
  const { doctor } = useDoctor();

  async function sendData(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!selectedPatient || !doctor) return;

    const payload: AllergyPayload = {
      ...data,
      medicalRecordId: selectedPatient.medicalRecordId,
      doctorId: doctor.id,
    };

    try {
      await createAllergyByDoctor(payload);
      toast.success("Allergia creata correttamente")
      setAddModal(false);
      onAllergyChange();
    } catch (err) {
      toast.error("errore nella creazioen")
      console.error("errore nell'invio dati", err);
    }
  }

  return (
    <ModalBaseLayout label="Aggiungi Allergia" onClose={() => setAddModal(false)}>
      <form onSubmit={sendData} className="grid gap-4 sm:grid-cols-2">
        <DoctorModalInput
          label="Allergene"
          type="text"
          placeholder="Allergene"
          onChange={(e) => setData((prev) => ({ ...prev, allergen: e.target.value }))}
        />

        <DoctorModalInput
          label="Reazioni"
          type="text"
          placeholder="Reazioni"
          onChange={(e) => setData((prev) => ({ ...prev, reaction: e.target.value }))}
        />

        <DoctorModalInput
          label="Data di inizio"
          type="date"
          onChange={(e) =>
            setData((prev) => ({
              ...prev,
              startDate: new Date(e.target.value),
            }))
          }
        />

        <div className="flex min-w-0 flex-col gap-2">
          <Label htmlFor="allergy-add-severity" className="text-foreground">
            Gravità
          </Label>
          <Select
            inputId="allergy-add-severity"
            options={options}
            value={selected}
            onChange={(e) =>
              setData((prev) => ({
                ...prev,
                severity: e?.value as Severity,
              }))
            }
            placeholder="Seleziona una gravità"
            isClearable
          />
        </div>

        <div className="sm:col-span-2">
          <DoctorModalInputTextArea
            label="Note"
            placeholder="Note"
            onChange={(e) => setData((prev) => ({ ...prev, note: e.target.value }))}
          />
        </div>

        <ModalFooter className="sm:col-span-2">
          <Button type="button" variant="outline" onClick={() => setAddModal(false)}>
            Annulla
          </Button>
          <Button type="submit">Aggiungi Allergia</Button>
        </ModalFooter>
      </form>
    </ModalBaseLayout>
  );
}
