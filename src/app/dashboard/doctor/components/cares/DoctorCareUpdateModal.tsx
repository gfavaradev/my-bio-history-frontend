import { Care, Diagnosis } from "@/Types/Types";
import ModalBaseLayout from "../ui/ModalBaseLayout";
import DoctorModalInputTextArea from "../ui/DoctorModalInputTextArea";
import DoctorModalInput from "../ui/DoctorModalInput";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { updateCare } from "@/lib/api/care";
import { useDoctor } from "../shared/DoctorProvider";
import { toast } from "sonner";
import Select from "../ui/DoctorSelect";
import { Label } from "@/components/ui/label";
import { Stethoscope } from "lucide-react";
import { IconBadge } from "@/components/dashboard/primitives";
import { ModalFooter } from "../ui/ClinicalList";

type DoctorCareUpdateModalProps = {
  selectedCare: Care;
  diagnoses: Diagnosis[];
  setUpdateModal: (v: boolean) => void;
  onCareChange: () => void;
};

export default function DoctorCareUpdateModal({
  selectedCare,
  diagnoses,
  setUpdateModal,
  onCareChange,
}: DoctorCareUpdateModalProps) {
  const [formData, setFormData] = useState({
    description: selectedCare.description ?? "",
    dailyFrequency: selectedCare.dailyFrequency ?? 1,
    durationDays: selectedCare.durationDays ?? 1,
    diagnosisId: selectedCare.diagnosisId ?? 0,
  });

  const doctor = useDoctor().doctor;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!doctor) return;

    try {
      const payload = {
        ...formData,
        doctorId: doctor.id,
      };

      await updateCare(selectedCare.id, payload);
      toast.success("Terapia modificata correttamente");
      onCareChange();
      setUpdateModal(false);
    } catch (err) {
      toast.error("Errore nella modifica");
      console.error("errore nella modifica", err);
    }
  };

  const currentDiagnosis = diagnoses.find((d) => d.cares.some((c, i) => c.id === selectedCare.id));

  return (
    <ModalBaseLayout label="Modifica Terapia" onClose={() => setUpdateModal(false)}>
      <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
        <div className="flex items-center gap-3 rounded-lg bg-muted/50 px-3 py-2.5 sm:col-span-2">
          <IconBadge tone="primary" size="sm">
            <Stethoscope />
          </IconBadge>
          <div className="min-w-0">
            <span className="block text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Diagnosi attualmente associata
            </span>
            <div className="truncate text-sm font-medium text-foreground">
              {currentDiagnosis ? currentDiagnosis.pathologyName : "Nessuna diagnosi associata"}
            </div>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-2 sm:col-span-2">
          <Label htmlFor="care-update-diagnosis" className="text-foreground">
            Modifica Diagnosi associata
          </Label>
          <Select
            inputId="care-update-diagnosis"
            placeholder="Seleziona una diagnosi"
            options={diagnoses.map((d) => ({ value: d.id, label: d.pathologyName }))}
            value={diagnoses
              .map((d) => ({ value: d.id, label: d.pathologyName }))
              .find((opt) => opt.value === formData.diagnosisId)}
            onChange={(option) => setFormData((prev) => ({ ...prev, diagnosisId: option!.value }))}
          />
        </div>

        <div className="sm:col-span-2">
          <DoctorModalInputTextArea
            label="Descrizione / Note"
            value={formData.description}
            onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
            rows={3}
          />
        </div>

        <DoctorModalInput
          type="number"
          label="Frequenza giornaliera"
          min={1}
          placeholder="es. 2"
          value={formData.dailyFrequency}
          onChange={(e) => setFormData((prev) => ({ ...prev, dailyFrequency: Number(e.target.value) }))}
        />

        <DoctorModalInput
          type="number"
          min={1}
          placeholder="es. 7"
          label="Durata (giorni)"
          value={formData.durationDays}
          onChange={(e) => setFormData((prev) => ({ ...prev, durationDays: Number(e.target.value) }))}
        />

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
