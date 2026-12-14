"use client";
import Image from "next/image";
import { useDoctor } from "../shared/DoctorProvider";
import { Button } from "@/components/ui/button";
import { FileDown, FilePen, ImageUp, Printer, Search, Signature, Square, SquareCheckBig, Stamp } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getPatientsByDoctorIdFilter } from "@/lib/api/doctor";
import { Patient } from "@/Types/Types";
import AnimatedList from "@/components/AnimatedList";
import { Logo } from "@/components/brand/logo";
import { PageHeader } from "@/components/dashboard/primitives";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const autoFillRowClass =
  "flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left text-sm text-foreground transition-colors outline-none select-none hover:bg-muted/70 focus-visible:ring-[3px] focus-visible:ring-ring/50";

export default function AllegatoFPreview() {
  const [autoFill, setAutoFill] = useState({
    datiPaziente: false,
    accertamenti: false,
    schedaSanitaria: false,
  });

  const [patients, setPatients] = useState<Patient[]>([]);
  const [search, setSearch] = useState<{
    firstName?: string;
    lastName?: string;
  }>({});
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  const { doctor } = useDoctor();
  const signature = "ciao";

  const searchContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    async function fetchPatients() {
      if (!doctor) return;
      const data = await getPatientsByDoctorIdFilter(doctor.id, search.firstName);
      setPatients(data);
    }
    fetchPatients();
  }, [doctor, search.firstName]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (!searchContainerRef.current) return;
      if (!searchContainerRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  console.log(patients, "in allegato");
  return (
    <div className="space-y-6">
      <PageHeader
        title="Allegato E"
        description="Scheda di accesso in ospedale: scegli il paziente, personalizza il documento e stampalo."
        icon={<FilePen />}
        actions={
          <>
            <Button variant="outline">
              <FileDown />
              Esporta in PDF
            </Button>
            <Button onClick={() => window.print()}>
              <Printer />
              Stampa
            </Button>
          </>
        }
      />

      {/* NB: nessun antenato del foglio deve essere posizionato/trasformato, altrimenti la stampa (.print-area) si sposta. */}
      <div className="grid items-start gap-6 2xl:grid-cols-[minmax(0,1fr)_340px]">
        {/* Anteprima: foglio A4 */}
        <section aria-label="Anteprima documento" className="min-w-0 overflow-x-auto rounded-2xl border bg-muted/50 p-4 sm:p-8">
          <div id="parte sinistra" className="print-area mx-auto flex w-[210mm]">
            <div className="flex min-h-[297mm] w-[210mm] flex-col rounded-sm bg-white px-[16mm] py-[14mm] text-sm leading-relaxed text-black shadow-(--shadow-elevated)">
              <header className="flex items-start justify-between gap-6 border-b border-black/10 pb-5">
                <Logo className="shrink-0" />
                <h1 className="self-end text-center text-sm font-bold tracking-wide">SCHEDA DI ACCESSO IN OSPEDALE</h1>
                <p className="shrink-0 rounded-sm border border-black/25 px-2 py-0.5 text-xs font-semibold tracking-wide uppercase">
                  Allegato E
                </p>
              </header>

              <div className="mt-8 flex flex-col gap-3">
                <p>Caro collega,</p>
                <p className="leading-relaxed">
                  Invio in ospedale{" "}
                  {selectedPatient?.sex?.toUpperCase() === "F"
                    ? "la paziente "
                    : selectedPatient?.sex?.toUpperCase() === "M"
                      ? "il paziente "
                      : "il/la paziente "}
                  <span className="font-bold">
                    {selectedPatient
                      ? `${selectedPatient.firstName} ${selectedPatient.lastName}`
                      : "— Seleziona un paziente"}
                  </span>{" "}
                  {selectedPatient?.sex?.toUpperCase() === "F"
                    ? "nata il "
                    : selectedPatient?.sex?.toUpperCase() === "M"
                      ? "nato il "
                      : "nato/a il "}
                  {selectedPatient && (
                    <span className="font-bold">{new Date(selectedPatient.birthday).toLocaleDateString("it-IT")}</span>
                  )}{" "}
                  con Codice Fiscale: <span className="wrap-break-word font-bold">{selectedPatient?.taxCode ?? "————"}</span>
                </p>

                <div className="mt-5 flex flex-col gap-6">
                  <section className="space-y-2">
                    <span className="font-bold">1.Motivo del ricovero</span>
                    <div aria-hidden="true" className="h-24 rounded-sm border border-dashed border-black/15" />
                  </section>
                  <section className="space-y-2">
                    <span className="font-bold">2.Accertamenti eventualmente effettuati e terapie in atto</span>
                    <div aria-hidden="true" className="h-24 rounded-sm border border-dashed border-black/15" />
                  </section>
                  <section className="space-y-2">
                    <span className="font-bold">3.Dati estratti dalla scehda sanitaria</span>
                    <div aria-hidden="true" className="h-24 rounded-sm border border-dashed border-black/15" />
                  </section>
                </div>
              </div>

              <p className="mt-10">
                Sono disponibile, previo contatto telefonico, ad ulteriori consultazioni durante il periodo di ricovero.
                Ti segnalo l'oppurtunità che al termine del ricovero mi sia cortesemente inviata una esauriente relazione
                clinica
              </p>

              <footer className="mt-auto flex flex-col pt-10">
                <div className="flex items-end justify-between gap-6">
                  <div className="flex size-[100px] items-center justify-center overflow-hidden rounded-sm border border-dashed border-black/20 text-[11px] text-black/45">
                    <Image src={signature} alt="Carica Timbro" width={100} height={100} className="max-h-full max-w-full object-contain" />
                  </div>
                  <div className="flex size-[100px] items-center justify-center overflow-hidden rounded-sm border border-dashed border-black/20 text-[11px] text-black/45">
                    <Image src={signature} alt="Carica Firma" width={100} height={100} className="max-h-full max-w-full object-contain" />
                  </div>
                  <div className="text-right">
                    Trapani
                    <p className="font-bold">
                      {new Date().toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" })}
                    </p>
                  </div>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-6 border-t border-black/10 pt-4">
                  <div>
                    <p className="font-bold">Recapito telefonico</p>
                    {doctor?.phoneNumber}
                  </div>
                  <div>
                    <p className="font-bold">Email</p>
                    {doctor?.firstName}| email Mancante
                  </div>
                </div>
              </footer>
            </div>
          </div>
        </section>

        {/* Pannello di personalizzazione */}
        <aside id="parte destra" className="order-first space-y-6 2xl:order-none">
          <div className="surface space-y-4 p-5">
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-foreground">Personalizza il tuo allegato E</h2>
              <p className="text-sm text-muted-foreground">Logo, timbro e firma compariranno sul documento.</p>
            </div>
            <div className="grid gap-2 sm:grid-cols-3 2xl:grid-cols-1">
              <Button variant="outline" className="justify-start">
                <ImageUp />
                Carica Logo
              </Button>
              <Button variant="outline" className="justify-start">
                <Stamp />
                Carica Timbro
              </Button>
              <Button variant="outline" className="justify-start">
                <Signature />
                Carica Firma
              </Button>
            </div>
          </div>

          <div className="surface space-y-5 p-5">
            <h2 className="text-base font-semibold text-foreground">Modifica file allegato E</h2>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <Label htmlFor="allegato-e-patient-search">Paziente</Label>
                <p className="truncate text-xs text-muted-foreground">
                  {search.firstName === "" ? "seleziona paziente" : search.firstName}
                </p>
              </div>
              <div ref={searchContainerRef} className="relative">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  id="allegato-e-patient-search"
                  type="search"
                  className="pl-9"
                  placeholder="Ricerca paziente"
                  autoComplete="off"
                  onFocus={() => setSearchOpen(true)}
                  onChange={(e) =>
                    setSearch((prev) => ({
                      ...prev,
                      firstName: e.target.value,
                    }))
                  }
                  value={search.firstName ?? ""}
                />
                {searchOpen && patients && patients.length > 0 && (
                  <div className="absolute z-50 mt-2 w-full rounded-xl border bg-popover p-1.5 text-popover-foreground shadow-(--shadow-elevated) animate-in fade-in zoom-in-95">
                    <p className="px-2 pt-1 pb-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">Pazienti</p>
                    <AnimatedList
                      items={patients.map((p) => `${p.firstName} ${p.lastName}`)}
                      className="w-full! max-h-56 overflow-y-auto [&_.scroll-list]:max-h-none! [&_.scroll-list]:p-0! [&_[data-index]]:mb-0.5!"
                      showGradients={false}
                      itemClassName="mb-0! rounded-lg! bg-transparent! px-3! py-2! transition-colors hover:bg-accent! [&.selected]:bg-accent! [&_.item-text]:text-sm [&_.item-text]:text-foreground!"
                      onItemSelect={(p: Patient, i: number) => {
                        const full = patients[i];
                        setSelectedPatient(full);
                        setSearch({ firstName: `${full.firstName} ${full.lastName}` });
                        setSearchOpen(false);
                      }}
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-1">
              <p className="pb-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">Compilazione automatica</p>
              <button
                type="button"
                aria-pressed={autoFill.datiPaziente}
                className={autoFillRowClass}
                onClick={() => setAutoFill((prev) => ({ ...prev, datiPaziente: !prev.datiPaziente }))}
              >
                {autoFill.datiPaziente ? (
                  <SquareCheckBig className="size-[18px] shrink-0 text-primary" />
                ) : (
                  <Square className="size-[18px] shrink-0 text-muted-foreground" />
                )}
                <span>Compila automaticamente dati paziente</span>
              </button>

              <button
                type="button"
                aria-pressed={autoFill.accertamenti}
                className={autoFillRowClass}
                onClick={() => setAutoFill((prev) => ({ ...prev, accertamenti: !prev.accertamenti }))}
              >
                {autoFill.accertamenti ? (
                  <SquareCheckBig className="size-[18px] shrink-0 text-primary" />
                ) : (
                  <Square className="size-[18px] shrink-0 text-muted-foreground" />
                )}
                <span>Compila automaticamente accertamenti effettuati e terapie</span>
              </button>

              <button
                type="button"
                aria-pressed={autoFill.schedaSanitaria}
                className={autoFillRowClass}
                onClick={() => setAutoFill((prev) => ({ ...prev, schedaSanitaria: !prev.schedaSanitaria }))}
              >
                {autoFill.schedaSanitaria ? (
                  <SquareCheckBig className="size-[18px] shrink-0 text-primary" />
                ) : (
                  <Square className="size-[18px] shrink-0 text-muted-foreground" />
                )}
                <span>Compila automaticamente dati scheda sanitaria</span>
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
