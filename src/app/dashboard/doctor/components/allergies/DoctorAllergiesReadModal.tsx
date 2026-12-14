import { Allergy, Patient } from "@/Types/Types"
import ModalBaseLayout from "../ui/ModalBaseLayout";
import DoctorPatientInfo from "../ui/DoctorPatientInfo";
import { Button } from "@/components/ui/button";
import DoctorModalReadOnlyField from "../ui/DoctorModalReadOnlyField";



type DoctorAllergiesReadModalProps = {
    selectedAllergy: Allergy,
    selectPatient: Patient,
    setReadModal: (v: boolean) => void;

}


export default function DoctorAllergiesReadModal({ selectedAllergy, selectPatient, setReadModal }: DoctorAllergiesReadModalProps) {

    return (
        <ModalBaseLayout
            label="Test"
            onClose={() => setReadModal(false)}
            children2={<DoctorPatientInfo selectedPatient={selectPatient}></DoctorPatientInfo>}
        >
            <dl className="grid gap-3">
                <DoctorModalReadOnlyField label="Allergene" value={selectedAllergy.allergen} />
                <DoctorModalReadOnlyField label="Reazione" value={selectedAllergy.reaction} />
            </dl>
            <div className="mt-auto flex justify-end border-t pt-4">
                <Button type="button" onClick={() => setReadModal(false)} >Chiudi</Button>
            </div>
        </ModalBaseLayout>
    )
}
