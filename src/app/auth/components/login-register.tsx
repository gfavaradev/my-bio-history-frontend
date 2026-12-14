'use client'

import { AnimatePresence, motion } from "framer-motion"
import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { FolderHeart, ShieldCheck, Stethoscope } from "lucide-react"
import { Logo } from "@/components/brand/logo"
import { BackToSiteLink } from "./auth-shell"
import Login from "./login/login-view"
import Register from "./register/register-view"

const highlights = [
    {
        icon: ShieldCheck,
        title: "Dati protetti e riservati",
        description: "Le tue informazioni sanitarie restano private e al sicuro.",
    },
    {
        icon: FolderHeart,
        title: "Tutta la tua storia clinica in un posto",
        description: "Referti, vaccini, allergie e terapie sempre a portata di mano.",
    },
    {
        icon: Stethoscope,
        title: "Condivisione semplice con il tuo medico",
        description: "Collabora con i professionisti che ti seguono, senza carta.",
    },
]

export default function LoginRegister() {
    // "/auth?mode=register" apre direttamente la registrazione (link "Crea account" della landing)
    const searchParams = useSearchParams()
    const [isRegister, setIsRegister] = useState<boolean>(searchParams.get("mode") === "register")

    return (
        <div className="flex min-h-screen w-full flex-1 bg-background">
            {/* Pannello brand (solo desktop) */}
            <aside className="bg-brand-gradient relative isolate hidden h-screen shrink-0 overflow-hidden text-white lg:sticky lg:top-0 lg:flex lg:w-[44%] lg:flex-col lg:justify-between lg:p-10 xl:w-[42%] xl:p-14">
                {/* Decorazioni: la classe `dark` rende chiare le linee della griglia sul fondo scuro */}
                <div
                    aria-hidden="true"
                    className="dark bg-grid pointer-events-none absolute inset-0 -z-10 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
                />
                <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 -z-10 size-80 rounded-full bg-white/10 blur-3xl" />
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-16 -z-10 size-96 rounded-full bg-brand/25 blur-3xl" />

                <Logo href="/" tile textClassName="text-white [&>span]:text-white/75" />

                <div className="max-w-md space-y-10">
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            suppressHydrationWarning
                            key={isRegister ? "register-text" : "login-text"}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="space-y-3"
                        >
                            <p className="text-4xl font-bold tracking-tight text-balance xl:text-5xl">
                                {isRegister ? "Benvenuto!" : "Bentornato"}
                            </p>
                            <p className="text-lg text-white/80">
                                {isRegister ? "Sei nel posto giusto." : "Accedi per continuare"}
                            </p>
                        </motion.div>
                    </AnimatePresence>

                    <ul className="space-y-5">
                        {highlights.map(({ icon: Icon, title, description }) => (
                            <li key={title} className="flex items-start gap-4">
                                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20 backdrop-blur-sm">
                                    <Icon className="size-5" aria-hidden="true" />
                                </span>
                                <div className="space-y-0.5">
                                    <p className="font-semibold">{title}</p>
                                    <p className="text-sm text-white/70">{description}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                <p className="text-xs text-white/60">La tua storia clinica, sempre con te.</p>
            </aside>

            {/* Colonna form */}
            <div className="relative flex min-w-0 flex-1 flex-col">
                <header className="px-4 pt-5 sm:px-8 sm:pt-6 lg:px-12">
                    <BackToSiteLink className="-ml-2.5" />
                </header>

                <main className="flex flex-1 flex-col items-center justify-center px-4 py-8 sm:px-8 lg:px-12 lg:py-12">
                    <div className="mb-8 lg:hidden">
                        <Logo href="/" markClassName="size-10" />
                    </div>

                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            suppressHydrationWarning
                            key={isRegister ? "register-form" : "login-form"}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="w-full"
                        >
                            {isRegister ? (
                                <Register setIsRegister={setIsRegister} />
                            ) : (
                                <Login setIsRegister={setIsRegister} />
                            )}
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>
        </div>
    )
}
