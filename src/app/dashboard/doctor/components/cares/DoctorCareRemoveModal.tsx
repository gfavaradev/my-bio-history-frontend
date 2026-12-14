import { Care } from "@/Types/Types";
import ModalBaseLayout from "../ui/ModalBaseLayout";
import { Button } from "@/components/ui/button";
import DoctorModalReadOnlyField from "../ui/DoctorModalReadOnlyField";
import { softDeleteCare } from "@/lib/api/care";
import { toast } from "sonner";
import { AlertTriangle } from "lucide-react";
import { IconBadge } from "@/components/dashboard/primitives";
import { ModalFooter } from "../ui/ClinicalList";

type DoctorCareRemoveModalProps = {
  selectedCare: Care;
  setRemoveModal: (v: boolean) => void;
  onCareChange: () => void;
};

export default function DoctorCareRemoveModal({
  selectedCare,
  setRemoveModal,
  onCareChange,
}: DoctorCareRemoveModalProps) {
  async function handleDelete() {
    try {
      await softDeleteCare(selectedCare.id);
      toast.success("Terapia rimossa")
      onCareChange();
      setRemoveModal(false);
    } catch (err) {
        toast.error("Errore nella rimozione")
      console.error("Errore cancellazione terapia", err);
    }
  }

  return (
    <ModalBaseLayout label="Rimuovi terapia" onClose={() => setRemoveModal(false)}>
      <div className="flex items-start gap-4">
        <IconBadge tone="destructive">
          <AlertTriangle />
        </IconBadge>
        <div className="min-w-0 space-y-1">
          <p className="font-semibold text-foreground">Eliminare questa terapia?</p>
          <p className="text-sm text-muted-foreground">
            La terapia verrà rimossa dalla cartella clinica del paziente.
          </p>
        </div>
      </div>

      <dl className="grid gap-3 sm:grid-cols-2 sm:[&>:first-child]:col-span-2">
        <DoctorModalReadOnlyField label="Descrizione / Note" value={selectedCare.description} />

        <DoctorModalReadOnlyField label="Frequenza giornaliera" value={selectedCare.dailyFrequency} />

        <DoctorModalReadOnlyField label="Durata (giorni)" value={selectedCare.durationDays} />
      </dl>

      <ModalFooter>
        <Button type="button" variant="outline" onClick={() => setRemoveModal(false)}>
          Annulla
        </Button>
        <Button type="button" variant="destructive" onClick={handleDelete}>
          Elimina
        </Button>
      </ModalFooter>
    </ModalBaseLayout>
  );
}
