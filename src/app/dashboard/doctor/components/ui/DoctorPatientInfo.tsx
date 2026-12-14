import { Patient } from "@/Types/Types";
import { InitialsAvatar } from "@/components/dashboard/primitives";

function InfoField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0 space-y-0.5">
      <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</dt>
      <dd className="text-sm font-medium break-words text-foreground">{children}</dd>
    </div>
  );
}

export default function DoctorPatientInfo({
  selectedPatient,
  children,
}: {
  selectedPatient: Patient;
  children?: React.ReactNode;
}) {
  return (
    <section className="flex h-full flex-col">
      {selectedPatient && (
        <div className="flex h-full flex-col gap-4 rounded-2xl border bg-muted/40 p-5">
          <div className="flex items-center gap-3">
            <InitialsAvatar firstName={selectedPatient.firstName} lastName={selectedPatient.lastName} className="size-11" />
            <div className="min-w-0">
              <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Paziente</p>
              <p className="truncate text-lg font-semibold text-foreground">
                {selectedPatient.firstName} {selectedPatient.lastName}
              </p>
            </div>
          </div>

          <div aria-hidden="true" className="h-px bg-border" />

          <dl className="grid grid-cols-2 gap-x-6 gap-y-3">
            <InfoField label="Codice fiscale">{selectedPatient.taxCode}</InfoField>
            <InfoField label="Data di nascita">{new Date(selectedPatient.birthday).toLocaleDateString()}</InfoField>
            <InfoField label="Età">{selectedPatient.age}</InfoField>
            <InfoField label="Sesso">{selectedPatient.sex}</InfoField>
            <InfoField label="Comune">{selectedPatient.municipality}</InfoField>
            <InfoField label="Provincia">{selectedPatient.province}</InfoField>
            <InfoField label="Stato">{selectedPatient.state}</InfoField>
            <InfoField label="Telefono">{selectedPatient.phoneNumber}</InfoField>
          </dl>
        </div>
      )}
    </section>
  );
}
