import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Elementi di layout condivisi dalle pagine di autenticazione.
   Nessuna logica: solo presentazione.
   ------------------------------------------------------------------ */

/** Link discreto per tornare al sito pubblico. */
export function BackToSiteLink({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50",
        className,
      )}
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      Torna al sito
    </Link>
  );
}

/** Pagina con card centrata (recupero password, verifica email...). */
export function AuthCenteredLayout({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className="relative isolate flex min-h-screen w-full flex-1 flex-col overflow-hidden bg-background">
      {/* Decorazioni */}
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_35%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -bottom-48 -z-10 size-[28rem] rounded-full bg-brand/10 blur-3xl"
      />

      <header className="px-4 pt-5 sm:px-8 sm:pt-6">
        <BackToSiteLink className="-ml-2.5" />
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full max-w-md animate-in duration-300 fade-in zoom-in-95">
          <div className="mb-8 flex justify-center">
            <Logo href="/" markClassName="size-10" />
          </div>
          <div className={cn("surface p-6 sm:p-8", className)}>{children}</div>
        </div>
      </main>
    </div>
  );
}
