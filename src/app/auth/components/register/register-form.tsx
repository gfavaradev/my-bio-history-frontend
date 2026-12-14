"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { IconBadge } from "@/components/dashboard/primitives";
import { register as registerUser } from "@/lib/api/auth";
import { UserRole } from "@/Types/Types";
import { cn } from "@/lib/utils";
import { Eye, EyeOff, Loader2, LockKeyhole, Stethoscope, UserRound } from "lucide-react";

const FormSchema = z.object({
    role: z.enum(["DOCTOR", "PATIENT"]),
    name: z.string().min(1, { message: "Inserisci il tuo nome." }),
    surname: z.string().min(1, { message: "Inserisci il tuo cognome." }),
    email: z.string().email({ message: "Inserisci un'email valida." }),
    password: z.string().min(6, { message: "La password deve avere almeno 6 caratteri." }),
    birthday: z.string().optional(),
    taxCode: z.string().optional(),
    phoneNumber: z.string().optional(),
    specialization: z.string().optional(),
    licenseNumber: z.string().optional(),
    place: z.string().optional(),
});

type FormValues = z.infer<typeof FormSchema>;

const roleOptions = [
    { value: "PATIENT", label: "Paziente", description: "Gestisci la tua storia clinica", icon: UserRound },
    { value: "DOCTOR", label: "Dottore", description: "Segui i tuoi pazienti", icon: Stethoscope },
] as const;

/** Intestazione di gruppo per i campi del form (solo presentazione). */
function FormSection({
    title,
    icon,
    className,
    children,
}: {
    title: string;
    icon?: React.ReactNode;
    className?: string;
    children: React.ReactNode;
}) {
    return (
        <section className={cn("space-y-4", className)}>
            <div className="flex items-center gap-3">
                <h2 className="flex items-center gap-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase [&_svg]:size-3.5">
                    {icon}
                    {title}
                </h2>
                <span aria-hidden="true" className="h-px flex-1 bg-border" />
            </div>
            {children}
        </section>
    );
}

export function RegisterForm() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const form = useForm<FormValues>({
        resolver: zodResolver(FormSchema),
        defaultValues: {
            role: "PATIENT",
            name: "",
            surname: "",
            email: "",
            password: "",
            birthday: "",
            taxCode: "",
            phoneNumber: "",
            specialization: "",
            licenseNumber: "",
            place: "",
        },
    });

    const onSubmit = async (data: FormValues) => {
        setLoading(true);
        try {
            const commonFields = {
                email: data.email.trim(),
                password: data.password,
                role: data.role,
            };

            const profileFields = {
                firstName: data.name,
                lastName: data.surname,
                birthday: data.birthday || null,
                taxCode: data.taxCode || null,
                phoneNumber: data.phoneNumber || null,
            };

            const payload = data.role === "DOCTOR" 
                ? { 
                    ...commonFields, 
                    doctor: { 
                        ...profileFields, 
                        specialization: data.specialization, 
                        licenseNumber: data.licenseNumber, 
                        place: data.place 
                    } 
                }
                : { 
                    ...commonFields, 
                    patient: profileFields 
                };

            const res = await registerUser(payload);
            const role = res?.user?.role || data.role;
            
            toast.success("Registrazione completata! Controlla la tua email.");
            router.push(`/auth/email-verification?role=${role}`);
        } catch (err: any) {
            console.error("[Register] Errore:", err);
            const errorMsg = err.response?.data?.error || err.response?.data?.message || "Errore di rete. Riprova più tardi.";
            toast.error(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-7">
                <FormField
                    control={form.control}
                    name="role"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Ruolo</FormLabel>
                            <FormControl>
                                <RadioGroup
                                    onValueChange={field.onChange}
                                    defaultValue={field.value}
                                    className="grid grid-cols-2 gap-3"
                                >
                                    {roleOptions.map(({ value, label, description, icon: Icon }) => (
                                        <Label
                                            key={value}
                                            htmlFor={`role-${value}`}
                                            className="relative flex cursor-pointer flex-col items-start gap-3 rounded-xl border bg-card p-3.5 leading-tight transition-colors hover:border-primary/40 hover:bg-muted/40 has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/50 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5 sm:p-4 dark:bg-input/20 dark:has-[[data-state=checked]]:bg-primary/10"
                                        >
                                            <RadioGroupItem
                                                id={`role-${value}`}
                                                value={value}
                                                className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4"
                                            />
                                            <IconBadge size="sm">
                                                <Icon />
                                            </IconBadge>
                                            <span className="space-y-1">
                                                <span className="block text-sm font-semibold text-foreground">{label}</span>
                                                <span className="block text-xs font-normal text-muted-foreground">
                                                    {description}
                                                </span>
                                            </span>
                                        </Label>
                                    ))}
                                </RadioGroup>
                            </FormControl>
                            <FormMessage className="text-xs" />
                        </FormItem>
                    )}
                />

                <FormSection title="Dati personali" icon={<UserRound />}>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nome</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Mario" {...field} />
                                    </FormControl>
                                    <FormMessage className="text-xs" />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="surname"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Cognome</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Rossi" {...field} />
                                    </FormControl>
                                    <FormMessage className="text-xs" />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="birthday"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Data di nascita</FormLabel>
                                    <FormControl>
                                        <Input type="date" className="dark:[color-scheme:dark]" {...field} />
                                    </FormControl>
                                    <FormMessage className="text-xs" />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="taxCode"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Codice Fiscale</FormLabel>
                                    <FormControl>
                                        <Input placeholder="CF..." {...field} />
                                    </FormControl>
                                    <FormMessage className="text-xs" />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="phoneNumber"
                            render={({ field }) => (
                                <FormItem className="sm:col-span-2">
                                    <FormLabel>Telefono</FormLabel>
                                    <FormControl>
                                        <Input placeholder="320..." {...field} />
                                    </FormControl>
                                    <FormMessage className="text-xs" />
                                </FormItem>
                            )}
                        />
                    </div>
                </FormSection>

                <FormSection title="Account" icon={<LockKeyhole />}>
                    <div className="grid gap-4">
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input type="email" placeholder="tuo@esempio.com" {...field} />
                                    </FormControl>
                                    <FormMessage className="text-xs" />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Password</FormLabel>
                                    <div className="relative">
                                        <FormControl>
                                            <Input
                                                type={showPassword ? "text" : "password"}
                                                placeholder="••••••••"
                                                className="pr-10"
                                                {...field}
                                            />
                                        </FormControl>
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword((v) => !v)}
                                            aria-label={showPassword ? "Nascondi password" : "Mostra password"}
                                            aria-pressed={showPassword}
                                            className="absolute top-1/2 right-1.5 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                        >
                                            {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                                        </button>
                                    </div>
                                    <FormMessage className="text-xs" />
                                </FormItem>
                            )}
                        />
                    </div>
                </FormSection>

                {form.watch("role") === "DOCTOR" && (
                    <FormSection
                        title="Informazioni Professionali"
                        icon={<Stethoscope />}
                        className="animate-in duration-300 fade-in slide-in-from-top-2"
                    >
                        <div className="grid gap-4 sm:grid-cols-2">
                            <FormField
                                control={form.control}
                                name="specialization"
                                render={({ field }) => (
                                    <FormItem className="sm:col-span-2">
                                        <FormLabel>Specializzazione</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Cardiologo" {...field} />
                                        </FormControl>
                                        <FormMessage className="text-xs" />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="licenseNumber"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Numero Licenza</FormLabel>
                                        <FormControl>
                                            <Input placeholder="12345" {...field} />
                                        </FormControl>
                                        <FormMessage className="text-xs" />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="place"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Luogo</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Trapani" {...field} />
                                        </FormControl>
                                        <FormMessage className="text-xs" />
                                    </FormItem>
                                )}
                            />
                        </div>
                    </FormSection>
                )}

                <Button className="w-full" size="lg" type="submit" disabled={loading}>
                    {loading ? (
                        <>
                            <Loader2 className="animate-spin" />
                            Registrazione in corso...
                        </>
                    ) : (
                        "Registrati"
                    )}
                </Button>
            </form>
        </Form>
    );
}
