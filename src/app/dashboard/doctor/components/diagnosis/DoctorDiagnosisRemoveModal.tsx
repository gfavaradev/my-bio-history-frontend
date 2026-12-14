import { Diagnosis } from "@/Types/Types";
import ModalBaseLayout from "../ui/ModalBaseLayout";
import { FormEvent } from "react";
import { softDeleteDiagnosis } from "@/lib/api/diagnosis";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import DoctorModalReadOnlyField from "../ui/DoctorModalReadOnlyField";
import { AlertTriangle } from "lucide-react";
import { IconBadge } from "@/components/dashboard/primitives";
import { ModalFooter } from "../ui/ClinicalList";

type DoctorDiagnosisRemoveModalProps = {
  selectedDiagnosis: Diagnosis;
  setRemoveModal: (v: boolean) => void;
  onDiagnosisChange: () => void;
};

export default function DoctorDiagnosisRemoveModal({
  selectedDiagnosis,
  setRemoveModal,
  onDiagnosisChange,
}: DoctorDiagnosisRemoveModalProps) {
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      await softDeleteDiagnosis(selectedDiagnosis.id);
      toast.success("Diagnosi rimossa");
      onDiagnosisChange();
    } catch {
      toast.error("Errore");
      throw new Error("errore nella rimozione");
    }
  }

  return (
    <ModalBaseLayout label="Rimuovi diagnosi" onClose={() => setRemoveModal(false)}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex items-start gap-4">
          <IconBadge tone="destructive">
            <AlertTriangle />
          </IconBadge>
          <div className="min-w-0 space-y-1">
            <p className="font-semibold break-words text-foreground">
              Eliminare la diagnosi «{selectedDiagnosis.pathologyName}»?
            </p>
            <p className="text-sm text-muted-foreground">
              La diagnosi verrà rimossa dalla cartella clinica del paziente.
            </p>
          </div>
        </div>

        <dl className="grid gap-3">
          <DoctorModalReadOnlyField label="Patologia" value={selectedDiagnosis.pathologyName} />

          <DoctorModalReadOnlyField label="Descrizione / note" value={selectedDiagnosis.description} />
        </dl>

        <ModalFooter>
          <Button type="button" variant="outline" onClick={() => setRemoveModal(false)}>
            Annulla
          </Button>
          <Button type="submit" variant="destructive">
            Elimina
          </Button>
        </ModalFooter>
      </form>
    </ModalBaseLayout>
  );
}
