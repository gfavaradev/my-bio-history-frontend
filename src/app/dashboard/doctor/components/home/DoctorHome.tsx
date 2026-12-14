import {
  Cake,
  CalendarClock,
  CalendarDays,
  ClipboardList,
  IdCard,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Stethoscope,
  TriangleAlert,
  UserRound,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import DoctorHomeCards from "../ui/DoctorHomeCards";
import DoctorVaccinesPatient from "../vaccines/DoctorVaccinesList";

import { Allergy, Care, Diagnosis, MedicalRecord, Patient, Vaccine } from "@/Types/Types";
import { getPatients } from "@/lib/api/patient";

import { SkeletonDemo } from "@/components/ui/SkeletonDemo";
import DoctorAllergiesList from "../allergies/DoctorAllergiesList";
import DoctorDiagnosisList from "../diagnosis/DoctorDiagnosisList";
import { useDoctor } from "../shared/DoctorProvider";
import { motion } from "framer-motion";
import DoctorCareList from "../cares/DoctorCareList";
import { getMedicalRecordById } from "@/lib/api/medicalRecord";
import { getPatientsByDoctorIdFilter } from "@/lib/api/doctor";
import { EmptyState, IconBadge, InitialsAvatar, PageHeader } from "@/components/dashboard/primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

function TabTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg font-semibold tracking-tight text-foreground">{children}</h3>;
}

export default function DoctorHome() {
  const [loadingPatients, setLoadingPatients] = useState<boolean>(true);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient>();
  const [allergies, setAllergies] = useState<Allergy[]>([]);
  const [vaccines, setVaccines] = useState<Vaccine[]>([]);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);
  const [cares, setCares] = useState<Care[]>([]);
  const [selectedButton, setSelectedButton] = useState<string>("Riepilogo");
  const [medicalRecord, setMedicalRecord] = useState<MedicalRecord | null>();
  const [togglePatientSection, setTogglePatientSection] = useState<boolean>(true);
  const [search, setSearch] = useState<{
    firstName?: string;
    lastName?: string;
  }>({});
  const [searchOpen, setSearchOpen] = useState(false);

  const doctor = useDoctor().doctor;
  useEffect(() => {
    async function fetchPatients() {
      try {
        if (!doctor) return;
        setLoadingPatients(true);

        const data = await getPatientsByDoctorIdFilter(doctor.id, search.firstName);
        setPatients(data);
        setSelectedPatient(data[0]);
      } catch (err) {
        console.error("errore nel caricamento pazienti", err);
      } finally {
        setLoadingPatients(false);
      }
    }
    fetchPatients();
  }, [doctor]);

  async function fetchMedicalRecord(id: number) {
    setMedicalRecord(null);
    setAllergies([]);
    setVaccines([]);
    setDiagnoses([]);
    setCares([]);

    const data: MedicalRecord = await getMedicalRecordById(id);

    setMedicalRecord(data);
    setAllergies(data.allergies);
    setVaccines(data.vaccines);
    setDiagnoses(data.diagnosis);
    setCares(data.cares);
  }

  useEffect(() => {
    if (!selectedPatient) return;

    fetchMedicalRecord(selectedPatient.id);
  }, [selectedPatient]);

  const patientCount = Array.isArray(patients) ? patients.length : 0;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Cartella clinica"
        description="Seleziona un paziente per consultarne e aggiornarne la storia clinica."
        icon={<ClipboardList />}
        actions={
          !togglePatientSection && (
            <Button
              variant="outline"
              onClick={() => setTogglePatientSection(true)}
              aria-expanded={false}
            >
              <PanelLeftOpen />
              Pazienti
              {!loadingPatients && (
                <span className="rounded-full bg-muted px-1.5 text-xs font-medium text-muted-foreground tabular-nums">
                  {patientCount}
                </span>
              )}
            </Button>
          )
        }
      />

      <div
        id="right"
        className={cn("grid items-start gap-6", togglePatientSection && "lg:grid-cols-[300px_minmax(0,1fr)]")}
      >
        {/* Elenco pazienti */}
        {togglePatientSection && (
          <motion.aside
            key="PatientsectionView"
            id="PatientsectionView"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="surface flex flex-col overflow-hidden lg:sticky lg:top-24 lg:max-h-[calc(100dvh-8rem)]"
          >
            <div className="flex items-center justify-between gap-2 border-b px-4 py-3">
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold text-foreground">Pazienti</h3>
                {!loadingPatients && (
                  <Badge variant="secondary" className="rounded-full tabular-nums">
                    {patientCount}
                  </Badge>
                )}
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="size-8 text-muted-foreground hover:text-foreground"
                onClick={() => setTogglePatientSection(false)}
                aria-label="Nascondi elenco pazienti"
                aria-controls="PatientsectionView"
                aria-expanded={true}
                title="Nascondi elenco pazienti"
              >
                <PanelLeftClose />
              </Button>
            </div>

            <div id="filtersection" className="border-b p-3">
              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  type="search"
                  className="pl-9"
                  placeholder="Cerca paziente per nome o CF"
                  aria-label="Cerca paziente per nome o CF"
                />
              </div>
            </div>

            <div id="Patientlist" className="max-h-80 min-h-0 flex-1 overflow-y-auto p-2 lg:max-h-none">
              {loadingPatients ? (
                <div aria-busy="true" aria-label="Caricamento pazienti">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <SkeletonDemo key={i} />
                  ))}
                </div>
              ) : Array.isArray(patients) && patients.length > 0 ? (
                <ul className="space-y-1">
                  {patients.map((patient: Patient, i) => {
                    const isSelected = selectedPatient?.id === patient.id;
                    return (
                      <li key={patient.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedPatient(patients[i])}
                          aria-pressed={isSelected}
                          className={cn(
                            "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                            isSelected ? "bg-primary/10 ring-1 ring-primary/30" : "hover:bg-muted/70",
                          )}
                        >
                          <InitialsAvatar firstName={patient.firstName} lastName={patient.lastName} className="size-10" />
                          <div className="min-w-0 flex-1">
                            <p className={cn("truncate text-sm font-semibold", isSelected ? "text-primary" : "text-foreground")}>
                              {patient.firstName} {patient.lastName}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                              Età {patient.age} · CF {patient.taxCode}
                            </p>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <EmptyState
                  icon={<Users />}
                  title="Nessun paziente"
                  description="I pazienti associati al tuo profilo compariranno qui."
                  className="border-0 bg-transparent px-4 py-10"
                />
              )}
            </div>
          </motion.aside>
        )}

        <div className="min-w-0 space-y-6" id="rightpart">
          {/* Intestazione paziente selezionato */}
          <section className="surface p-5 sm:p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <InitialsAvatar
                firstName={selectedPatient?.firstName}
                lastName={selectedPatient?.lastName}
                className="size-14 text-lg sm:size-16 sm:text-xl"
              />
              <div className="min-w-0 flex-1 space-y-1.5">
                <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Cartella clinica paziente
                </p>
                <h3 className="truncate text-xl font-bold tracking-tight text-foreground">
                  {selectedPatient ? `${selectedPatient.firstName} ${selectedPatient.lastName}` : "Nessun paziente selezionato"}
                </h3>
                <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays aria-hidden="true" className="size-4" />
                    Data di nascita:{" "}
                    <span className="font-medium text-foreground">
                      {selectedPatient?.birthday ? new Date(selectedPatient.birthday).toLocaleDateString() : "-"}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Cake aria-hidden="true" className="size-4" />
                    Età: <span className="font-medium text-foreground">{selectedPatient?.age ?? "-"}</span>
                  </span>
                  <span className="inline-flex min-w-0 items-center gap-1.5">
                    <IdCard aria-hidden="true" className="size-4 shrink-0" />
                    CF: <span className="font-medium break-all text-foreground">{selectedPatient?.taxCode ?? "-"}</span>
                  </span>
                </div>
              </div>
              <Badge
                variant="outline"
                className="gap-1.5 self-start rounded-full border-warning/40 bg-warning/18 px-2.5 py-1 text-warning-foreground sm:self-center dark:text-warning"
              >
                <TriangleAlert />
                Allergie: Noci
              </Badge>
            </div>
          </section>

          {/* Tab sezioni */}
          <div className="overflow-x-auto pb-1">
            <div role="group" aria-label="Sezioni della cartella clinica" className="inline-flex gap-1 rounded-xl bg-muted p-1">
              <DoctorHomeCards onClick={() => setSelectedButton("Riepilogo")} active={selectedButton} label="Riepilogo" />
              <DoctorHomeCards onClick={() => setSelectedButton("Allergie")} active={selectedButton} label="Allergie" />
              <DoctorHomeCards onClick={() => setSelectedButton("Diagnosi")} active={selectedButton} label="Diagnosi" />
              <DoctorHomeCards onClick={() => setSelectedButton("Terapie")} active={selectedButton} label="Terapie" />
              <DoctorHomeCards onClick={() => setSelectedButton("Visite")} active={selectedButton} label="Visite" />
              <DoctorHomeCards onClick={() => setSelectedButton("Vaccini")} active={selectedButton} label="Vaccini" />
            </div>
          </div>

          <div className="grid items-start gap-6 2xl:grid-cols-[minmax(0,1fr)_280px]">
            {/* Contenuto tab */}
            <section className="surface min-w-0 p-5 sm:p-6">
              {selectedButton == "Riepilogo" ? (
                <div className="space-y-4">
                  <TabTitle>Riepilogo</TabTitle>
                  {!selectedPatient ? (
                    <EmptyState
                      icon={<UserRound />}
                      title="Seleziona un paziente"
                      description="Scegli un paziente dall'elenco per visualizzarne la cartella clinica."
                    />
                  ) : (
                    <EmptyState
                      icon={<LayoutDashboard />}
                      title="Riepilogo non disponibile"
                      description="Usa le schede qui sopra per consultare allergie, diagnosi, terapie e vaccini del paziente."
                    />
                  )}
                </div>
              ) : selectedButton == "Allergie" ? (
                <div className="space-y-4">
                  <TabTitle>Allergie</TabTitle>
                  <DoctorAllergiesList
                    allergies={allergies}
                    selectedPatient={selectedPatient}
                    onAllergyChanged={() => fetchMedicalRecord(selectedPatient!.id)}
                  />
                </div>
              ) : selectedButton == "Vaccini" ? (
                <div className="space-y-4">
                  <TabTitle>Vaccini</TabTitle>
                  <DoctorVaccinesPatient
                    vaccines={vaccines}
                    selectedPatient={selectedPatient}
                    onVaccineChange={() => fetchMedicalRecord(selectedPatient!.id)}
                  />
                </div>
              ) : selectedButton == "Diagnosi" ? (
                <div className="space-y-4">
                  <TabTitle>Diagnosi</TabTitle>

                  <DoctorDiagnosisList
                    diagnoses={diagnoses}
                    selectedPatient={selectedPatient}
                    onDiagnosisChange={() => fetchMedicalRecord(selectedPatient!.id)}
                  />
                </div>
              ) : selectedButton == "Terapie" ? (
                <div className="space-y-4">
                  <TabTitle>Terapie</TabTitle>

                  <DoctorCareList
                    cares={cares}
                    diagnoses={diagnoses}
                    selectedPatient={selectedPatient}
                    onCaresChange={() => fetchMedicalRecord(selectedPatient!.id)}
                  />
                </div>
              ) : selectedButton == "Visite" ? (
                <div className="space-y-4">
                  <TabTitle>Visite</TabTitle>
                  <EmptyState
                    icon={<Stethoscope />}
                    title="In arrivo"
                    description="Lo storico delle visite del paziente sarà disponibile a breve."
                  />
                </div>
              ) : (
                ""
              )}
            </section>

            {/* Appuntamenti */}
            <aside className="surface p-5">
              <div className="mb-4 flex items-center gap-2.5">
                <IconBadge size="sm">
                  <CalendarClock />
                </IconBadge>
                <h3 className="text-base font-semibold text-foreground">Appuntamenti</h3>
              </div>
              <EmptyState
                icon={<CalendarClock />}
                title="Nessun appuntamento"
                description="Gli appuntamenti del paziente compariranno qui."
                className="px-4 py-8"
              />
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}

/*useEffect(() => {
    if (!selectedPatient) return;
    async function fetchPatientData(id: number) {
      setAllergies(await getAllergiesByPatientId(id));
      setVaccines(await getVaccinesByPatientId(id));
    }

    fetchPatientData(selectedPatient.medicalRecord.id);
  }, [selectedPatient]); */
