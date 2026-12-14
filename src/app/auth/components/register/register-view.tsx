"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

function RegisterFormSkeleton() {
  return (
    <div className="space-y-6" aria-hidden="true">
      <div className="grid grid-cols-2 gap-3">
        <Skeleton className="h-24 rounded-xl" />
        <Skeleton className="h-24 rounded-xl" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-full rounded-lg" />
          </div>
        ))}
      </div>
      <Skeleton className="h-11 w-full rounded-xl" />
    </div>
  );
}

const RegisterForm = dynamic(() => import("./register-form").then((mod) => mod.RegisterForm), {
  ssr: false,
  loading: () => <RegisterFormSkeleton />,
});

export default function Register({ setIsRegister }: { setIsRegister: (value: boolean) => void }) {
  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="surface p-6 sm:p-8">
        <div className="mb-7 space-y-1.5">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Crea un account</h1>
          <p className="text-sm text-muted-foreground">
            Inserisci i tuoi dati per iniziare a gestire la tua storia clinica.
          </p>
        </div>
        <RegisterForm />
      </div>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Hai già un account?{" "}
        <button
          type="button"
          onClick={() => setIsRegister(false)}
          className="rounded-sm font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          Accedi
        </button>
      </p>
    </div>
  );
}
