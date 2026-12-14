"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "react-hot-toast";
import { login } from "@/lib/api/auth";
import { UserRole } from "@/Types/Types";
import { Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const loginSchema = z.object({
  email: z.string().email("Inserisci un'email valida"),
  password: z.string().min(6, "La password deve avere almeno 6 caratteri"),
});

type LoginValues = z.infer<typeof loginSchema>;

export function LoginForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: LoginValues) => {
    if (loading) return;
    
    setLoading(true);
    try {
      const data = await login(values.email, values.password);
      // Il ruolo si trova in data.user.role in base al tuo JSON
      const role = data?.user?.role as UserRole;

      if (!role) {
        console.error("[Login] Struttura risposta inattesa:", data);
        throw new Error("Ruolo non trovato nella risposta del server");
      }

      toast.success("Accesso effettuato!");

      // Reindirizzamento in base al ruolo
      switch (role.toUpperCase()) {
        case UserRole.ADMIN:
          router.push("/dashboard/admin");
          break;
        case UserRole.DOCTOR:
          router.push("/dashboard/doctor");
          break;
        case UserRole.PATIENT:
          router.push("/dashboard/patient");
          break;
        default:
          toast.error("Ruolo non riconosciuto: " + role);
      }
    } catch (err: any) {
      console.error("[Login] Dettagli errore 401:", err.response?.data);
      const message = err.response?.data?.message || err.response?.data?.error || "Email o password non corretti";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <div className="relative">
          <Mail
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            {...register("email")}
            id="email"
            type="email"
            placeholder="nome@esempio.it"
            className="pl-10"
            aria-invalid={!!errors.email}
            disabled={loading}
            autoComplete="email"
          />
        </div>
        {errors.email && (
          <p className="text-xs font-medium text-destructive animate-in fade-in slide-in-from-top-1">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor="password">Password</Label>
          <Link
            href="/auth/forgot-password"
            className="rounded-sm text-sm font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            Password dimenticata?
          </Link>
        </div>
        <div className="relative">
          <Lock
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            {...register("password")}
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            className="px-10"
            aria-invalid={!!errors.password}
            disabled={loading}
            autoComplete="current-password"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Nascondi password" : "Mostra password"}
            aria-pressed={showPassword}
            disabled={loading}
            className="absolute top-1/2 right-1.5 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-50"
          >
            {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
        {errors.password && (
          <p className="text-xs font-medium text-destructive animate-in fade-in slide-in-from-top-1">
            {errors.password.message}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" disabled={loading} className="w-full">
        {loading ? (
          <>
            <Loader2 className="animate-spin" />
            Attendere...
          </>
        ) : (
          "Accedi"
        )}
      </Button>
    </form>
  );
}
