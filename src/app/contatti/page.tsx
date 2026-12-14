"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "react-hot-toast";
import { CheckCircle2, Clock, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const contactInfo = [
  {
    icon: MapPin,
    label: "Indirizzo",
    value: "Via della Salute 123, 00100 Roma (RM)",
  },
  {
    icon: Phone,
    label: "Telefono",
    value: "0923-254658",
    href: "tel:+390923254658",
  },
  {
    icon: Mail,
    label: "Email",
    value: "amministrazionemybiohistory@gmail.com",
    href: "mailto:amministrazionemybiohistory@gmail.com",
  },
  {
    icon: Clock,
    label: "Orari",
    value: "Lun–Ven: 08:00–18:00",
  },
];

/* =========================
   PAGINA CONTATTI
========================= */
export default function Contatti() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    messaggio: "",
    consenso: false,
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;

    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.consenso) {
      toast.error("Devi accettare la Privacy Policy.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        "/api/contact",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nome: formData.nome,
            email: formData.email,
            messaggio: formData.messaggio,
          }),
        }
      );

      if (!res.ok) throw new Error("Errore nell'invio del messaggio");

      setSubmitted(true);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="relative isolate flex-1">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px]">
          <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
          <div className="absolute -top-32 left-1/2 h-[380px] w-[680px] -translate-x-1/2 rounded-full bg-primary/12 blur-3xl" />
        </div>

        <div className="mx-auto max-w-6xl px-4 pt-12 pb-20 sm:px-6 lg:px-8 lg:pt-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold tracking-wide text-primary uppercase">Contatti</p>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">Contattaci</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Hai domande sulla piattaforma o sul tuo account? Scrivici: ti risponderemo al più presto.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
            {/* INFO */}
            <section className="bg-brand-gradient relative overflow-hidden rounded-3xl p-7 text-white shadow-(--shadow-elevated) sm:p-8">
              <div aria-hidden className="bg-grid absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_bottom_right,black_10%,transparent_70%)]" />
              <div className="relative">
                <h2 className="text-xl font-semibold">Informazioni di contatto</h2>
                <p className="mt-1 text-sm font-medium tracking-wide text-white/70">MY-BIO-HISTORY</p>

                <ul className="mt-8 space-y-6">
                  {contactInfo.map(({ icon: Icon, label, value, href }) => (
                    <li key={label} className="flex items-start gap-4">
                      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20">
                        <Icon className="size-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-medium tracking-wide text-white/60 uppercase">{label}</p>
                        {href ? (
                          <a href={href} className="font-medium break-all underline-offset-4 hover:underline">
                            {value}
                          </a>
                        ) : (
                          <p className="font-medium">{value}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* FORM */}
            <section className="surface p-6 sm:p-8">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 py-12 text-center animate-in fade-in zoom-in-95">
                  <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-success/12 text-success">
                    <CheckCircle2 className="size-7" />
                  </span>
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">Messaggio inviato</h2>
                    <p className="mt-1 text-muted-foreground">Grazie! Ti risponderemo al più presto.</p>
                  </div>
                  <Button asChild variant="outline" className="mt-2">
                    <Link href="/">Torna alla home</Link>
                  </Button>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-semibold text-foreground">Scrivici un messaggio</h2>
                  <p className="mt-1 text-sm text-muted-foreground">Tutti i campi sono obbligatori.</p>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="nome">Nome e Cognome</Label>
                        <Input
                          id="nome"
                          type="text"
                          name="nome"
                          placeholder="Mario Rossi"
                          required
                          autoComplete="name"
                          onChange={handleChange}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          name="email"
                          placeholder="nome@esempio.it"
                          required
                          autoComplete="email"
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="messaggio">Messaggio</Label>
                      <Textarea
                        id="messaggio"
                        name="messaggio"
                        rows={5}
                        placeholder="Come possiamo aiutarti?"
                        required
                        className="min-h-32 resize-y"
                        onChange={handleChange}
                      />
                    </div>

                    <label className="flex cursor-pointer items-start gap-3 text-sm text-muted-foreground">
                      <input
                        type="checkbox"
                        name="consenso"
                        onChange={handleChange}
                        className="mt-0.5 size-4 shrink-0 cursor-pointer rounded accent-primary"
                      />
                      <span>
                        Accetto la{" "}
                        <Link href="/privacy-policy" className="font-medium text-primary underline-offset-4 hover:underline">
                          Privacy Policy
                        </Link>
                      </span>
                    </label>

                    <Button type="submit" size="lg" disabled={loading} className="w-full sm:w-auto">
                      {loading ? (
                        <>
                          <Loader2 className="animate-spin" />
                          Invio...
                        </>
                      ) : (
                        <>
                          Invia
                          <Send />
                        </>
                      )}
                    </Button>
                  </form>
                </>
              )}
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
