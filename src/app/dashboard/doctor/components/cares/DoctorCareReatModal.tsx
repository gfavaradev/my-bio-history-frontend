import ModalBaseLayout from "../ui/ModalBaseLayout";
import { Care, Patient } from "@/Types/Types";
import DoctorModalReadOnlyField from "../ui/DoctorModalReadOnlyField";
import { Button } from "@/components/ui/button";
import DoctorPatientInfo from "../ui/DoctorPatientInfo";

type Props = {
  selectedCare: Care;
  selectedPatient: Patient;
  setReadModal: (v: boolean) => void;
};

export default function DoctorCareReadModal({ selectedCare, selectedPatient, setReadModal }: Props) {
  return (
    <ModalBaseLayout
      children2={<DoctorPatientInfo selectedPatient={selectedPatient}></DoctorPatientInfo>}
      label="Dettagli terapia"
      onClose={() => setReadModal(false)}
    >
      <dl className="grid gap-3 sm:grid-cols-2 sm:[&>:first-child]:col-span-2">
        <DoctorModalReadOnlyField label="Descrizione" value={selectedCare.description} />

        <DoctorModalReadOnlyField label="Frequenza giornaliera" value={selectedCare.dailyFrequency} />

        <DoctorModalReadOnlyField label="Durata (giorni)" value={selectedCare.durationDays} />
      </dl>

      <div className="mt-auto flex justify-end border-t pt-4">
        <Button type="button" onClick={() => setReadModal(false)}>
          Chiudi
        </Button>
      </div>
    </ModalBaseLayout>
  );
}
