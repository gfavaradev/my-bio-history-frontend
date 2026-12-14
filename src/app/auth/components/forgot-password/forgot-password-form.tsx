"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "react-hot-toast";
import { forgotPassword, resetPassword } from "@/lib/api/auth";
import { cn } from "@/lib/utils";
import { ArrowLeft, Check, KeyRound, Loader2, Lock, LockKeyhole, Mail, MailCheck } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { IconBadge } from "@/components/dashboard/primitives";

const emailSchema = z.object({
  email: z.string().email("Inserisci un'email valida"),
});

const otpSchema = z.object({
  otp: z.string().length(6, "Il codice deve essere di 6 cifre"),
});

const passwordSchema = z.object({
  newPassword: z.string().min(6, "La password deve avere almeno 6 caratteri"),
  confirmPassword: z.string().min(6, "Conferma la password"),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Le password non coincidono",
  path: ["confirmPassword"],
});

type EmailValues = z.infer<typeof emailSchema>;
type OtpValues = z.infer<typeof otpSchema>;
type PasswordValues = z.infer<typeof passwordSchema>;

export function ForgotPasswordForm() {
  const router = useRouter();
  const [step, setStep] = useState<"email" | "otp" | "password">("email");
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpDigits, setOtpDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const emailForm = useForm<EmailValues>({
    resolver: zodResolver(emailSchema),
  });

  const otpForm = useForm<OtpValues>({
    resolver: zodResolver(otpSchema),
  });

  const passwordForm = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
  });

  const onEmailSubmit = async (values: EmailValues) => {
    setLoading(true);
    try {
      await forgotPassword(values.email);
      setEmail(values.email);
      setStep("otp");
      toast.success("Codice OTP inviato alla tua email");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Errore durante l'invio dell'email");
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    if (value && !/^\d$/.test(value)) return;

    const newDigits = [...otpDigits];
    newDigits[index] = value;
    setOtpDigits(newDigits);

    const fullOtp = newDigits.join("");
    otpForm.setValue("otp", fullOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    const newDigits = [...otpDigits];
    for (let i = 0; i < 6; i++) {
      newDigits[i] = pasted[i] || "";
    }
    setOtpDigits(newDigits);
    otpForm.setValue("otp", newDigits.join(""));
    inputRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const onOtpSubmit = async (values: OtpValues) => {
    setOtp(values.otp);
    setStep("password");
  };

  const onPasswordSubmit = async (values: PasswordValues) => {
    setLoading(true);
    try {
      await resetPassword({
        email,
        otp,
        newPassword: values.newPassword,
      });
      toast.success("Password resettata con successo!");
      router.push("/auth");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Codice non valido o scaduto");
    } finally {
      setLoading(false);
    }
  };

  const stepIndex = ["email", "otp", "password"].indexOf(step);

  return (
    <div className="space-y-7">
      <div className="flex flex-col items-center gap-4 text-center">
        <IconBadge size="lg" className="size-14 rounded-2xl [&_svg]:size-7">
          {step === "email" && <KeyRound />}
          {step === "otp" && <MailCheck />}
          {step === "password" && <LockKeyhole />}
        </IconBadge>
        <div className="space-y-1.5">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {step === "email" && "Recupera password"}
            {step === "otp" && "Inserisci codice OTP"}
            {step === "password" && "Nuova password"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {step === "email" && "Inserisci la tua email per ricevere il codice di reset"}
            {step === "otp" && (
              <>
                Abbiamo inviato un codice a 6 cifre a{" "}
                <span className="font-medium break-all text-foreground">{email}</span>
              </>
            )}
            {step === "password" && "Inserisci la tua nuova password"}
          </p>
        </div>
      </div>

      {/* Step indicator */}
      <ol className="flex items-center justify-center gap-2" aria-label="Passaggi">
        {["email", "otp", "password"].map((s, i) => (
          <li key={s} className="flex items-center gap-2">
            <span
              aria-current={step === s ? "step" : undefined}
              className={cn(
                "flex size-8 items-center justify-center rounded-full text-sm font-semibold transition-colors",
                step === s
                  ? "bg-primary text-primary-foreground shadow-sm shadow-primary/30"
                  : stepIndex > i
                    ? "bg-primary/15 text-primary"
                    : "bg-muted text-muted-foreground"
              )}
            >
              {stepIndex > i ? <Check className="size-4" aria-hidden="true" /> : i + 1}
            </span>
            {i < 2 && (
              <span
                aria-hidden="true"
                className={cn("h-0.5 w-8 rounded-full transition-colors", stepIndex > i ? "bg-primary/40" : "bg-border")}
              />
            )}
          </li>
        ))}
      </ol>

      {/* Step 1: Email */}
      {step === "email" && (
        <form onSubmit={emailForm.handleSubmit(onEmailSubmit)} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                {...emailForm.register("email")}
                id="email"
                type="email"
                placeholder="nome@esempio.it"
                className="pl-10"
                aria-invalid={!!emailForm.formState.errors.email}
              />
            </div>
            {emailForm.formState.errors.email && (
              <p className="text-xs font-medium text-destructive">{emailForm.formState.errors.email.message}</p>
            )}
          </div>
          <Button type="submit" size="lg" disabled={loading} className="w-full">
            {loading ? (
              <>
                <Loader2 className="animate-spin" />
                Attendere...
              </>
            ) : (
              "Invia codice"
            )}
          </Button>
        </form>
      )}

      {/* Step 2: OTP */}
      {step === "otp" && (
        <form onSubmit={otpForm.handleSubmit(onOtpSubmit)} className="space-y-5">
          <div className="space-y-3">
            <Label className="justify-center">Codice OTP</Label>
            <div className="mx-auto grid max-w-xs grid-cols-6 gap-2 sm:gap-2.5" onPaste={handleOtpPaste}>
              {otpDigits.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => { inputRefs.current[i] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(i, e)}
                  aria-label={`Cifra ${i + 1} di 6`}
                  className={cn(
                    "h-12 w-full min-w-0 rounded-xl border bg-card text-center text-xl font-semibold text-foreground shadow-xs transition-[color,box-shadow,border-color] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/25 sm:h-14 dark:bg-input/30",
                    otpForm.formState.errors.otp ? "border-destructive" : "border-input"
                  )}
                />
              ))}
            </div>
            {otpForm.formState.errors.otp && (
              <p className="text-center text-xs font-medium text-destructive">{otpForm.formState.errors.otp.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Button type="submit" size="lg" disabled={otpDigits.join("").length < 6} className="w-full">
              Verifica codice
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => { setStep("email"); setOtpDigits(["", "", "", "", "", ""]); }}
              className="w-full font-medium text-muted-foreground hover:text-primary"
            >
              Non hai ricevuto il codice? Riprova
            </Button>
          </div>
        </form>
      )}

      {/* Step 3: New Password */}
      {step === "password" && (
        <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="newPassword">Nuova Password</Label>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                {...passwordForm.register("newPassword")}
                id="newPassword"
                type="password"
                placeholder="••••••••"
                className="pl-10"
                aria-invalid={!!passwordForm.formState.errors.newPassword}
              />
            </div>
            {passwordForm.formState.errors.newPassword && (
              <p className="text-xs font-medium text-destructive">{passwordForm.formState.errors.newPassword.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Conferma Nuova Password</Label>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                {...passwordForm.register("confirmPassword")}
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                className="pl-10"
                aria-invalid={!!passwordForm.formState.errors.confirmPassword}
              />
            </div>
            {passwordForm.formState.errors.confirmPassword && (
              <p className="text-xs font-medium text-destructive">{passwordForm.formState.errors.confirmPassword.message}</p>
            )}
          </div>

          <Button type="submit" size="lg" disabled={loading} className="w-full">
            {loading ? (
              <>
                <Loader2 className="animate-spin" />
                Attendere...
              </>
            ) : (
              "Reset Password"
            )}
          </Button>
        </form>
      )}

      <div className="border-t pt-5 text-center">
        <Link
          href="/auth"
          className="inline-flex items-center justify-center gap-1.5 rounded-sm text-sm font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> Torna al login
        </Link>
      </div>
    </div>
  );
}
