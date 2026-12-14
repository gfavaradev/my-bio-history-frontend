import { softDeleteAllergy } from "@/lib/api/allergy";
import { Allergy } from "@/Types/Types";
import ModalBaseLayout from "../ui/ModalBaseLayout";
import { Button } from "@/components/ui/button";
import DoctorModalReadOnlyField from "../ui/DoctorModalReadOnlyField";
import { toast } from "sonner";
import { AlertTriangle } from "lucide-react";
import { IconBadge } from "@/components/dashboard/primitives";
import { ModalFooter } from "../ui/ClinicalList";

type AllergyRemoveprops = {
  selectedAllergy: Allergy;
  setRemoveModal: (v: boolean) => void;
  onAllergyChange: () => void;
};

export default function DoctorAllergiesRemoveModal({
  selectedAllergy,
  setRemoveModal,
  onAllergyChange,
}: AllergyRemoveprops) {
  async function softDeletePatch(id: number) {
    try {
      await softDeleteAllergy(id);
      toast.success("Allergia rimossa correttamente");
      setRemoveModal(false);
      onAllergyChange();
    } catch (err) {
      toast.error("Errore nella rimozione");
      console.error("errore cancellazione Allergia", err);
    }
  }

  return (
    <ModalBaseLayout label="Rimuovi allergia" onClose={() => setRemoveModal(false)}>
      <div className="flex items-start gap-4">
        <IconBadge tone="destructive">
          <AlertTriangle />
        </IconBadge>
        <div className="min-w-0 space-y-1">
          <p className="font-semibold break-words text-foreground">Eliminare l&apos;allergia «{selectedAllergy?.allergen}»?</p>
          <p className="text-sm text-muted-foreground">
            L&apos;allergia verrà rimossa dalla cartella clinica del paziente.
          </p>
        </div>
      </div>

      <dl className="grid gap-3 sm:grid-cols-2 sm:[&>:last-child]:col-span-2">
        <DoctorModalReadOnlyField label="Allergene" value={selectedAllergy?.allergen} />
        <DoctorModalReadOnlyField label="Reazioni" value={selectedAllergy?.reaction} />
        <DoctorModalReadOnlyField
          label="Data di inizio"
          value={selectedAllergy?.startDate ? new Date(selectedAllergy.startDate).toLocaleDateString() : "-"}
        />
        <DoctorModalReadOnlyField label="Gravità" value={selectedAllergy?.severity} />
        <DoctorModalReadOnlyField label="Note" value={selectedAllergy?.note} />
      </dl>

      <ModalFooter>
        <Button type="button" variant="outline" onClick={() => setRemoveModal(false)}>
          Annulla
        </Button>
        <Button type="button" variant="destructive" onClick={() => softDeletePatch(selectedAllergy?.id)}>
          Elimina
        </Button>
      </ModalFooter>
    </ModalBaseLayout>
  );
}
