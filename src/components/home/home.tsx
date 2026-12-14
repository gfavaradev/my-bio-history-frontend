import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  CalendarCheck,
  CalendarClock,
  Check,
  ChevronDown,
  CheckCircle2,
  ClipboardList,
  FileText,
  FlaskConical,
  FolderOpen,
  LineChart,
  LockKeyhole,
  Pill,
  Quote,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
  Syringe,
  UserPlus,
  UserRound,
  Users,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button-variants";
import type { VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

const REGISTER_HREF = "/auth?mode=register";

/* ------------------------------------------------------------------ */
/* Contenuti                                                           */
/* ------------------------------------------------------------------ */

const highlights = [
  { icon: LockKeyhole, label: "Dati protetti" },
  { icon: Users, label: "Per tutta la famiglia" },
  { icon: Stethoscope, label: "Condivisi con il medico" },
];

const recordItems = [
  { icon: ShieldAlert, label: "Allergie" },
  { icon: Syringe, label: "Vaccini" },
  { icon: ClipboardList, label: "Diagnosi" },
  { icon: Pill, label: "Terapie" },
  { icon: FileText, label: "Referti e documenti" },
  { icon: CalendarCheck, label: "Appuntamenti" },
];

const steps = [
  {
    icon: UserPlus,
    title: "Crea il tuo account",
    text: "Registrati in pochi minuti come paziente o come medico e conferma il tuo indirizzo email.",
  },
  {
    icon: FolderOpen,
    title: "Costruisci la tua cartella",
    text: "Carica referti e documenti, tieni traccia di allergie e vaccini: tutto resta ordinato in un unico archivio.",
  },
  {
    icon: Stethoscope,
    title: "Condividi con il tuo medico",
    text: "Trova il tuo medico sulla piattaforma e prenota una visita: potrà consultare la tua cartella e aggiornare diagnosi e terapie.",
  },
];

const servizi = [
  {
    icon: FolderOpen,
    titolo: "Archivio Digitale",
    testo:
      "Conserva e organizza in modo sicuro tutti i tuoi documenti medici, referti e prescrizioni in un unico spazio digitale accessibile sempre.",
  },
  {
    icon: CalendarClock,
    titolo: "Appuntamenti",
    testo:
      "Pianifica e tieni traccia dei tuoi appuntamenti medici, ricevendo promemoria per non dimenticare visite e controlli.",
  },
  {
    icon: FlaskConical,
    titolo: "Esami",
    testo:
      "Gestisci e archivia i risultati degli esami diagnostici, con la possibilità di consultarli facilmente quando vuoi.",
  },
  {
    icon: Stethoscope,
    titolo: "Visita",
    testo:
      "Monitora le visite mediche programmate e registra informazioni importanti, per tenere sempre sotto controllo la tua salute.",
  },
  {
    icon: LineChart,
    titolo: "Risultati",
    testo: "Visualizza rapidamente i risultati di analisi e test diagnostici, suddivisi per data e tipologia.",
  },
  {
    icon: Pill,
    titolo: "Prescrizioni",
    testo:
      "Archivia e consulta le prescrizioni mediche, per avere sempre sotto mano le indicazioni terapeutiche e farmaci da assumere.",
  },
];

const audiences = [
  {
    icon: UserRound,
    eyebrow: "Per i pazienti",
    title: "La tua salute, e quella della tua famiglia, sempre in ordine",
    features: [
      "Riepilogo della cartella clinica con diagnosi e terapie in corso",
      "Allergie e vaccini sempre aggiornati",
      "Archivio di referti e documenti",
      "Ricerca del medico e prenotazione delle visite",
      "Elenco dei tuoi appuntamenti",
    ],
    cta: "Registrati come paziente",
    featured: false,
  },
  {
    icon: Stethoscope,
    eyebrow: "Per i medici",
    title: "Tutti i tuoi pazienti in un'unica scrivania digitale",
    features: [
      "Elenco pazienti con accesso rapido alla cartella clinica",
      "Gestione di diagnosi e terapie",
      "Registrazione di allergie e vaccini",
      "Calendario settimanale e mensile delle visite",
      "Compilazione e stampa dell'Allegato E",
    ],
    cta: "Registrati come medico",
    featured: true,
  },
];

const faqs = [
  {
    q: "Chi può usare My Bio History?",
    a: "Pazienti e medici. Durante la registrazione scegli il tuo ruolo: come paziente gestisci la tua cartella clinica, come medico segui i tuoi pazienti, le loro diagnosi e le terapie.",
  },
  {
    q: "Quali documenti posso caricare?",
    a: "Referti e documenti in formato PDF o JPEG, fino a 10 MB ciascuno. Li ritrovi sempre nella sezione Documenti della tua dashboard, pronti da consultare o scaricare.",
  },
  {
    q: "Come prenoto una visita?",
    a: "Dalla tua dashboard apri «Cerca Dottore», cerca il medico per cognome, luogo o specializzazione e scegli data e orario. Trovi poi la visita tra i tuoi appuntamenti.",
  },
  {
    q: "Ho dimenticato la password, cosa faccio?",
    a: "Nella pagina di accesso clicca su «Password dimenticata?»: riceverai via email un codice di 6 cifre per impostare una nuova password.",
  },
  {
    q: "Come posso contattarvi?",
    a: "Scrivici dalla pagina Contatti oppure chiamaci allo 0923-254658, dal lunedì al venerdì dalle 08:00 alle 18:00.",
  },
];

/* ------------------------------------------------------------------ */
/* Componenti di supporto                                              */
/* ------------------------------------------------------------------ */

/** Link con l'aspetto di un bottone: resta un server component, nessun JS lato client. */
function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
} & VariantProps<typeof buttonVariants>) {
  return (
    <Link href={href} className={cn(buttonVariants({ variant, size }), className)}>
      {children}
    </Link>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p className="text-primary text-sm font-semibold uppercase tracking-wide">{eyebrow}</p>
      <h2 className="text-foreground mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {description && <p className="text-muted-foreground mt-4 text-base leading-relaxed sm:text-lg">{description}</p>}
    </div>
  );
}

function FloatingCard({
  icon: Icon,
  title,
  text,
  tone,
  className,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  text: string;
  tone: "success" | "primary";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "bg-card/90 shadow-(--shadow-elevated) absolute hidden items-center gap-3 rounded-2xl border px-4 py-3 backdrop-blur-md sm:flex",
        className,
      )}
    >
      <span
        className={cn(
          "inline-flex size-9 items-center justify-center rounded-xl",
          tone === "success" ? "bg-success/12 text-success" : "bg-primary/10 text-primary",
        )}
      >
        <Icon className="size-5" />
      </span>
      <div>
        <p className="text-foreground text-sm font-semibold">{title}</p>
        <p className="text-muted-foreground text-xs">{text}</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Pagina                                                              */
/* ------------------------------------------------------------------ */

const Home = () => {
  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_65%)]" />
          <div className="bg-primary/15 absolute -top-48 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full blur-3xl" />
          <div className="bg-brand/15 absolute -right-48 top-1/3 size-[420px] rounded-full blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both max-w-2xl duration-700">
            <span className="bg-card/70 text-muted-foreground shadow-xs inline-flex items-center gap-2 rounded-full border py-1 pl-1 pr-3 text-xs font-medium backdrop-blur">
              <span className="bg-brand/15 text-brand inline-flex size-5 items-center justify-center rounded-full">
                <ShieldCheck className="size-3" />
              </span>
              La tua storia clinica, sempre con te
            </span>

            <h1 className="text-foreground mt-6 text-[2.5rem] font-extrabold leading-[1.06] tracking-tight sm:text-5xl xl:text-[3.6rem]">
              Innovazione e sicurezza per la{" "}
              <span className="from-primary to-brand bg-gradient-to-r via-[oklch(0.6_0.15_210)] bg-clip-text text-transparent">
                tua salute
              </span>
            </h1>

            <p className="text-muted-foreground mt-6 max-w-[54ch] text-lg leading-relaxed">
              Gestisci e condividi la tua storia clinica in modo semplice e sicuro con My Bio History. Referti,
              allergie, vaccini e terapie: tutto in un unico posto, sempre a portata di mano.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={REGISTER_HREF} size="lg" className="shadow-primary/25 shadow-lg">
                Crea il tuo account
                <ArrowRight />
              </ButtonLink>
              <ButtonLink href="#come-funziona" size="lg" variant="outline">
                Scopri come funziona
              </ButtonLink>
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
              {highlights.map(({ icon: Icon, label }) => (
                <li key={label} className="text-muted-foreground flex items-center gap-2 text-sm font-medium">
                  <span className="bg-primary/10 text-primary inline-flex size-6 items-center justify-center rounded-full">
                    <Icon className="size-3.5" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-in fade-in slide-in-from-bottom-6 fill-mode-both relative mx-auto w-full max-w-2xl duration-1000 lg:max-w-none">
            <div className="bg-card/60 shadow-(--shadow-elevated) relative rounded-[1.75rem] border p-2 backdrop-blur">
              <Image
                src="/home.png"
                alt="Una famiglia entra in uno studio medico dove il dottore consulta My Bio History"
                width={1920}
                height={1080}
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="aspect-[16/10] w-full rounded-[1.35rem] object-cover"
              />
            </div>

            <FloatingCard
              icon={CheckCircle2}
              tone="success"
              title="Referto archiviato"
              text="Disponibile in ogni momento"
              className="-bottom-6 -left-4 lg:-left-8"
            />
            <FloatingCard
              icon={BellRing}
              tone="primary"
              title="Promemoria visita"
              text="Non dimenticare i controlli"
              className="-top-6 right-4 lg:-right-4"
            />
          </div>
        </div>

        {/* Striscia: cosa contiene la cartella */}
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
          <Reveal>
            <div className="surface flex flex-col items-center gap-5 px-6 py-5 md:flex-row md:justify-between">
              <p className="text-foreground shrink-0 text-sm font-semibold">Tutto in un&apos;unica cartella clinica</p>
              <ul className="flex flex-wrap items-center justify-center gap-2 md:justify-end">
                {recordItems.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="bg-background text-muted-foreground inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium"
                  >
                    <Icon className="text-primary size-4" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- CHI SIAMO ---------------- */}
      <section id="chi-siamo" className="bg-card/50 scroll-mt-16 border-y py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <SectionHeading align="left" eyebrow="Chi siamo" title="Prendersi cura, un gesto alla volta" />
            <div className="text-muted-foreground mt-6 space-y-4 text-base leading-relaxed sm:text-lg">
              <p>
                My Bio History nasce dall’idea che prendersi cura della salute sia un gesto di affetto concreto e
                quotidiano. L’app vuole portare ordine nella gestione di documenti medici, referti e prescrizioni,
                evitando che si perdano tra cassetti o file del telefono.
              </p>
              <p>
                Mantenere tutto organizzato è un modo semplice ma fondamentale per proteggere chi amiamo, perché anche i
                piccoli gesti fanno la differenza.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <figure className="bg-brand-gradient shadow-(--shadow-elevated) relative overflow-hidden rounded-3xl p-8 text-white sm:p-10">
              <div
                aria-hidden
                className="bg-grid absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_top_right,black_10%,transparent_70%)]"
              />
              <div aria-hidden className="absolute -bottom-16 -right-16 size-56 rounded-full bg-white/10 blur-2xl" />
              <div className="relative">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
                  <Quote className="size-6" />
                </span>
                <figcaption className="mt-6 text-sm font-semibold uppercase tracking-wide text-white/70">
                  La nostra missione
                </figcaption>
                <blockquote className="mt-3 text-xl font-medium leading-relaxed sm:text-2xl sm:leading-relaxed">
                  Permetterti di raccogliere tutte le tue informazioni sanitarie, e quelle della tua famiglia, in un
                  unico archivio digitale: sicuro, ordinato e sempre facile da consultare, sia per te che per i tuoi
                  cari.
                </blockquote>
              </div>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* ---------------- COME FUNZIONA ---------------- */}
      <section id="come-funziona" className="scroll-mt-16 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Come funziona"
              title="Tre passi per mettere in ordine la tua salute"
              description="Inizi in pochi minuti e la tua storia clinica cresce con te, visita dopo visita."
            />
          </Reveal>

          <div className="relative mt-16">
            <div
              aria-hidden
              className="from-primary/0 via-primary/35 to-primary/0 absolute left-[16.66%] right-[16.66%] top-7 hidden h-px bg-gradient-to-r md:block"
            />
            <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
              {steps.map(({ icon: Icon, title, text }, i) => (
                <li key={title}>
                  <Reveal delay={i * 0.12} className="flex flex-col items-center text-center">
                    <span className="bg-card text-primary shadow-(--shadow-soft) relative inline-flex size-14 items-center justify-center rounded-2xl border">
                      <Icon className="size-6" />
                      <span className="bg-primary text-primary-foreground ring-background absolute -right-2 -top-2 inline-flex size-6 items-center justify-center rounded-full text-xs font-bold ring-4">
                        {i + 1}
                      </span>
                    </span>
                    <h3 className="text-foreground mt-6 text-lg font-semibold">{title}</h3>
                    <p className="text-muted-foreground mt-2 max-w-xs text-sm leading-relaxed">{text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------------- SERVIZI ---------------- */}
      <section id="servizi" className="bg-card/50 scroll-mt-16 border-y py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Servizi"
              title="I nostri servizi"
              description="Tutto ciò che serve per seguire la tua salute nel tempo, in un'unica piattaforma."
            />
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {servizi.map(({ icon: Icon, titolo, testo }, i) => (
              <Reveal key={titolo} delay={(i % 3) * 0.08} className="h-full">
                <article className="surface hover:border-primary/30 hover:shadow-(--shadow-elevated) group relative h-full overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1">
                  <div
                    aria-hidden
                    className="bg-primary/5 group-hover:bg-primary/10 absolute -right-16 -top-16 size-40 rounded-full transition-colors duration-300"
                  />
                  <span className="bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground relative inline-flex size-12 items-center justify-center rounded-2xl transition-colors duration-300">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="text-foreground relative mt-5 text-lg font-semibold">{titolo}</h3>
                  <p className="text-muted-foreground relative mt-2 text-sm leading-relaxed">{testo}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- PAZIENTI / MEDICI ---------------- */}
      <section id="per-chi" className="scroll-mt-16 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Per chi è"
              title="Pensata per pazienti e medici"
              description="Due esperienze dedicate, una sola storia clinica condivisa."
            />
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {audiences.map(({ icon: Icon, eyebrow, title, features, cta, featured }, i) => (
              <Reveal key={eyebrow} delay={i * 0.1} className="h-full">
                <article
                  className={cn(
                    "relative flex h-full flex-col overflow-hidden rounded-3xl border p-8 sm:p-10",
                    featured
                      ? "bg-brand-gradient shadow-(--shadow-elevated) border-transparent text-white"
                      : "bg-card shadow-(--shadow-soft)",
                  )}
                >
                  {featured && (
                    <div
                      aria-hidden
                      className="bg-grid absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_top_right,black_10%,transparent_70%)]"
                    />
                  )}
                  <div className="relative flex flex-1 flex-col">
                    <span
                      className={cn(
                        "inline-flex size-12 items-center justify-center rounded-2xl",
                        featured ? "bg-white/15 ring-1 ring-white/25" : "bg-primary/10 text-primary",
                      )}
                    >
                      <Icon className="size-6" />
                    </span>
                    <p
                      className={cn(
                        "mt-6 text-sm font-semibold uppercase tracking-wide",
                        featured ? "text-white/70" : "text-primary",
                      )}
                    >
                      {eyebrow}
                    </p>
                    <h3 className={cn("mt-2 text-2xl font-bold tracking-tight", !featured && "text-foreground")}>
                      {title}
                    </h3>

                    <ul className="mt-8 flex-1 space-y-3.5">
                      {features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <span
                            className={cn(
                              "mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full",
                              featured ? "bg-white/20 text-white" : "bg-success/15 text-success",
                            )}
                          >
                            <Check className="size-3.5" strokeWidth={3} />
                          </span>
                          <span className={cn("text-[15px]", featured ? "text-white/90" : "text-muted-foreground")}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-10">
                      <ButtonLink
                        href={REGISTER_HREF}
                        size="lg"
                        variant={featured ? "outline" : "default"}
                        className={cn(
                          featured &&
                            "border-transparent bg-white text-[oklch(0.35_0.12_258)] hover:bg-white/90 hover:text-[oklch(0.35_0.12_258)] dark:border-transparent dark:bg-white dark:hover:bg-white/90",
                        )}
                      >
                        {cta}
                        <ArrowRight />
                      </ButtonLink>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section id="faq" className="bg-card/50 scroll-mt-16 border-t py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:px-8">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Domande frequenti"
              title="Hai qualche dubbio?"
              description="Le risposte alle domande più comuni. Se non trovi quello che cerchi, siamo a un messaggio di distanza."
            />
            <ButtonLink href="/contatti" variant="outline" className="mt-8">
              Contattaci
              <ArrowRight />
            </ButtonLink>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="surface divide-y px-6 sm:px-8">
              {faqs.map(({ q, a }, i) => (
                <details key={q} name="faq" open={i === 0} className="group">
                  <summary className="text-foreground focus-visible:ring-ring/50 flex cursor-pointer list-none items-center justify-between gap-4 rounded-md py-5 text-left text-base font-semibold outline-none focus-visible:ring-[3px] [&::-webkit-details-marker]:hidden">
                    {q}
                    <ChevronDown className="text-muted-foreground size-5 shrink-0 transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <p className="text-muted-foreground pb-5 pr-8 text-[15px] leading-relaxed">{a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <Reveal>
          <div className="bg-brand-gradient shadow-(--shadow-elevated) relative mx-auto max-w-7xl overflow-hidden rounded-3xl px-6 py-16 text-center text-white sm:px-12 sm:py-20">
            <div
              aria-hidden
              className="bg-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]"
            />
            <div aria-hidden className="absolute -left-24 -top-24 size-72 rounded-full bg-white/10 blur-3xl" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">La tua salute, finalmente in ordine</h2>
              <p className="mt-4 text-lg text-white/80">
                Crea il tuo account e inizia a raccogliere referti, vaccini e terapie in un unico posto sicuro.
              </p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink
                  href={REGISTER_HREF}
                  size="lg"
                  className="bg-white text-[oklch(0.35_0.12_258)] shadow-none hover:bg-white/90"
                >
                  Crea il tuo account
                  <ArrowRight />
                </ButtonLink>
                <ButtonLink
                  href="/auth"
                  size="lg"
                  variant="outline"
                  className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white dark:border-white/30 dark:bg-white/10 dark:hover:bg-white/20"
                >
                  Ho già un account
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
};

export default Home;
