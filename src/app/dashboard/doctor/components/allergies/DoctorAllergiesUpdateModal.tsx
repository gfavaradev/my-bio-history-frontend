import { Allergy, AllergyFormData, AllergyUpdatePayload, Severity } from "@/Types/Types";
import ModalBaseLayout from "../ui/ModalBaseLayout";
import { FormEvent, useState } from "react";
import Select from "../ui/DoctorSelect";
import { updateAllergyByDoctor } from "@/lib/api/doctor";
import { useDoctor } from "../shared/DoctorProvider";
import { Button } from "@/components/ui/button";
import DoctorModalInput from "../ui/DoctorModalInput";
import DoctorModalInputTextArea from "../ui/DoctorModalInputTextArea";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { ModalFooter } from "../ui/ClinicalList";

type DoctorAllergiesUpdateModalProps = {
  selectedAllergy: Allergy;
  setUpdateModal: (v: boolean) => void;
  onAllergyChange: () => void;
};

export default function DoctorAllergiesUpdateModal({
  selectedAllergy,
  setUpdateModal,
  onAllergyChange,
}: DoctorAllergiesUpdateModalProps) {
  const options = [
    { value: Severity.LIEVE, label: "Lieve" },
    { value: Severity.MODERATA, label: "Moderata" },
    { value: Severity.GRAVE, label: "Grave" },
  ] as const;

  const doctor = useDoctor().doctor;

  const [data, setData] = useState<AllergyFormData>({
    allergen: selectedAllergy.allergen,
    reaction: selectedAllergy.reaction,
    note: selectedAllergy.note ?? "",
    startDate: selectedAllergy.startDate ? new Date(selectedAllergy.startDate) : new Date(),
    severity: selectedAllergy.severity,
  });

  const selected = options.find((option) => option.value === data.severity) ?? null;

  async function sendData(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!doctor) return;

    try {
      const payload: AllergyUpdatePayload = {
        ...data,
        doctorId: doctor.id,
      };
      await updateAllergyByDoctor(payload, selectedAllergy.id);
      onAllergyChange();
      toast.success("Allergia aggiornata correttamente");

      setUpdateModal(false);
    } catch (err) {
      toast.success("errore nell'aggiornamento");
      console.error("errore aggiornamento allergia", err);
    }
  }

  return (
    <ModalBaseLayout label="Modifica Allergia" onClose={() => setUpdateModal(false)}>
      <form onSubmit={sendData} className="grid gap-4 sm:grid-cols-2">
        <DoctorModalInput
          label="Allergene"
          type="text"
          value={data.allergen}
          onChange={(e) => setData((prev) => ({ ...prev, allergen: e.target.value }))}
        />

        <DoctorModalInput
          label="Reazioni"
          type="text"
          value={data.reaction}
          onChange={(e) => setData((prev) => ({ ...prev, reaction: e.target.value }))}
        />

        <DoctorModalInput
          label="Data di inizio"
          type="date"
          value={data.startDate.toISOString().split("T")[0]}
          onChange={(e) =>
            setData((prev) => ({
              ...prev,
              startDate: new Date(e.target.value),
            }))
          }
        />

        <div className="flex min-w-0 flex-col gap-2">
          <Label htmlFor="allergy-update-severity" className="text-foreground">
            Gravità
          </Label>
          <Select
            inputId="allergy-update-severity"
            options={options}
            value={selected}
            onChange={(e) =>
              setData((prev) => ({
                ...prev,
                severity: e?.value as Severity,
              }))
            }
            isClearable
          />
        </div>

        <div className="sm:col-span-2">
          <DoctorModalInputTextArea
            label="Note"
            value={data.note}
            onChange={(e) => setData((prev) => ({ ...prev, note: e.target.value }))}
          />
        </div>

        <ModalFooter className="sm:col-span-2">
          <Button type="button" variant="outline" onClick={() => setUpdateModal(false)}>
            Annulla
          </Button>
          <Button type="submit">Salva modifiche</Button>
        </ModalFooter>
      </form>
    </ModalBaseLayout>
  );
}
