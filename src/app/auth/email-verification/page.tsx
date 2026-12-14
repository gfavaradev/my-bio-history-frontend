"use client";

import Link from "next/link";
import { MailCheck, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IconBadge } from "@/components/dashboard/primitives";
import { AuthCenteredLayout } from "../components/auth-shell";

export default function EmailVerificationPage() {
  return (
    <AuthCenteredLayout>
      <div className="flex flex-col items-center gap-6 text-center">
        <span className="rounded-3xl bg-primary/5 p-2.5 ring-1 ring-primary/10">
          <IconBadge size="lg" className="size-16 rounded-2xl [&_svg]:size-8">
            <MailCheck />
          </IconBadge>
        </span>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Controlla la tua email
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Abbiamo inviato un link di verifica al tuo indirizzo email.
            Clicca sul link contenuto nel messaggio per attivare il tuo account.
          </p>
        </div>

        <div className="w-full space-y-3">
          <Button asChild size="lg" className="w-full">
            <Link href="/auth">
              Torna al Login
            </Link>
          </Button>

          <Link
            href="/auth"
            className="inline-flex items-center justify-center gap-1.5 rounded-sm text-sm font-medium text-muted-foreground transition-colors outline-none hover:text-primary focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" /> Torna indietro
          </Link>
        </div>

        <p className="w-full border-t pt-5 text-xs leading-relaxed text-muted-foreground">
          Non hai ricevuto l&apos;email? Controlla la cartella <strong className="font-semibold text-foreground">spam</strong> o attendi qualche minuto prima di riprovare.
        </p>
      </div>
    </AuthCenteredLayout>
  );
}
