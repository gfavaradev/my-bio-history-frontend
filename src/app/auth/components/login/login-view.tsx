"use client";

import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

function LoginFormSkeleton() {
  return (
    <div className="space-y-5" aria-hidden="true">
      {[0, 1].map((i) => (
        <div key={i} className="space-y-2">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-10 w-full rounded-lg" />
        </div>
      ))}
      <Skeleton className="h-11 w-full rounded-xl" />
    </div>
  );
}

const LoginForm = dynamic(() => import("./login-form").then((mod) => mod.LoginForm), {
  ssr: false,
  loading: () => <LoginFormSkeleton />,
});

export default function Login({ setIsRegister }: { setIsRegister: (value: boolean) => void }) {
  const searchParams = useSearchParams();
  const verified = searchParams.get("verified");

  useEffect(() => {
    if (verified === "true") {
      toast.success("Email verificata con successo!", {
        duration: 5000,
      });
    }
  }, [verified]);
  return (
    <div className="mx-auto w-full max-w-md">
      <div className="surface p-6 sm:p-8">
        <div className="mb-7 space-y-1.5">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Accedi</h1>
          <p className="text-sm text-muted-foreground">
            Bentornato! Accedi al tuo account per continuare a esplorare le funzionalità di My Bio History.
          </p>
        </div>
        <LoginForm />
      </div>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Non hai un account?{" "}
        <button
          type="button"
          onClick={() => setIsRegister(true)}
          className="rounded-sm font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          Registrati ora!
        </button>
      </p>
    </div>
  );
}
