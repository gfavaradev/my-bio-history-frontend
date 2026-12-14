"use client";

import {
    CircleUser,
    Settings,
    LogOut,
    ClipboardClock,
    PillBottle,
    Syringe,
    Upload,
    LayoutDashboard,
    Search,
    Stethoscope,
    Menu,
    Loader2,
    RotateCw
} from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isAxiosError } from "axios";
import { getCurrentPatient } from "@/lib/api/patient";
import { logout } from "@/lib/api/auth";
import { Patient, Allergy } from "@/Types/Types";
import { useTranslation } from "@/components/language-provider";
import { Logo, LogoMark } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/theme-switch";
import { InitialsAvatar, NavSectionLabel, navItemClass } from "@/components/dashboard/primitives";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

import PatientProfile from "./components/profile";
import PatientAllergy from "./components/allergy/page";
import PatientVaccines from "./components/vaccine/page";
import PatientDocuments from "./components/upload/page";
import PatientHome from "./components/patientHome";
import DashboardSettings from "@/components/dashboard/Settings";
import DoctorSearch from "./components/DoctorSearch";
import VisitedDoctors from "./components/VisitedDoctors";
import PatientAppointments from "./components/PatientAppointments";

type MainArea = "cartella" | "profilo" | "settings" | "visite" | "allergy" | "vaccini" | "documenti" | "cercaDottori" | "mieiDottori";

type NavItem = {
    area: MainArea;
    label: string;
    icon: React.ReactNode;
};

export default function PatientPage() {
    const router = useRouter();
    const { t } = useTranslation();
    const [patient, setPatient] = useState<Patient | null>(null);
    const [loading, setLoading] = useState(true);
    const [mainArea, setMainArea] = useState<MainArea>("cartella");
    const [mobileNavOpen, setMobileNavOpen] = useState(false);
    const [loadError, setLoadError] = useState(false);
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        async function fetchPatient() {
            setLoading(true);
            setLoadError(false);
            try {
                const data = await getCurrentPatient();
                setPatient(data);
            } catch (err) {
                // 403: l'utente non è un paziente (es. medico). /dashboard lo porta alla sua dashboard.
                if (isAxiosError(err) && err.response?.status === 403) {
                    router.replace("/dashboard");
                    return;
                }
                console.error(err);
                setLoadError(true);
            }
            setLoading(false);
        }
        fetchPatient();
    }, [router, reloadKey]);

    // Logout
    async function handleLogout() {
        await logout();
        router.push("/auth");
    }

    if (loading) {
        return (
            <div className="flex min-h-screen w-full flex-col items-center justify-center gap-5 bg-background p-6">
                <LogoMark className="size-12" />
                <div role="status" aria-live="polite" className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <Loader2 className="size-4 animate-spin text-primary" />
                    {t("loading_patient")}
                </div>
            </div>
        );
    }

    // Prima, se il caricamento falliva (es. backend che non risponde), la pagina restava bianca.
    if (loadError || !patient) {
        return (
            <div className="flex min-h-screen w-full flex-col items-center justify-center gap-6 bg-background p-6 text-center">
                <LogoMark className="size-12" />
                <div className="max-w-sm space-y-2">
                    <h1 className="text-xl font-semibold text-foreground">Impossibile caricare il tuo profilo</h1>
                    <p className="text-sm text-muted-foreground">
                        Il server non ha risposto in tempo. Riprova tra qualche secondo: se il problema continua, esci ed effettua di nuovo l&apos;accesso.
                    </p>
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                    <Button onClick={() => setReloadKey((k) => k + 1)}>
                        <RotateCw />
                        Riprova
                    </Button>
                    <Button variant="outline" onClick={handleLogout}>
                        <LogOut />
                        Esci
                    </Button>
                </div>
            </div>
        );
    }

    const { firstName, lastName, user, allergies } = patient;

    // Mappa delle sezioni principali
    const sections: Record<MainArea, React.ReactNode> = {
        cartella: <PatientHome patient={patient} setMainArea={setMainArea} />,
        profilo: <PatientProfile userData={patient} userDataAccount={user} setMainArea={setMainArea} />,
        visite: <PatientAppointments />,
        mieiDottori: <VisitedDoctors />,
        cercaDottori: <DoctorSearch patientId={patient.id} />,
        allergy: <PatientAllergy />,
        vaccini: <PatientVaccines />,
        documenti: <PatientDocuments />,
        settings: <DashboardSettings />,
    };

    // Voci della sidebar (stesso ordine di sempre)
    const accountItems: NavItem[] = [
        { area: "profilo", label: t("profile"), icon: <CircleUser /> },
        { area: "settings", label: t("settings"), icon: <Settings /> },
    ];

    const clinicalItems: NavItem[] = [
        { area: "cartella", label: t("summary"), icon: <LayoutDashboard /> },
        { area: "visite", label: t("visits"), icon: <ClipboardClock /> },
        { area: "mieiDottori", label: "I Miei Dottori", icon: <Stethoscope /> },
        { area: "cercaDottori", label: "Cerca Dottore", icon: <Search /> },
        { area: "allergy", label: t("allergies"), icon: <PillBottle /> },
        { area: "vaccini", label: t("vaccines"), icon: <Syringe /> },
        { area: "documenti", label: t("documents"), icon: <Upload /> },
    ];

    const activeLabel = [...accountItems, ...clinicalItems].find((item) => item.area === mainArea)?.label;

    const selectArea = (area: MainArea) => {
        setMainArea(area);
        setMobileNavOpen(false);
    };

    const sidebar = (
        <div className="flex h-full flex-col">
            <div className="flex h-16 shrink-0 items-center border-b px-5">
                <Logo href="/" />
            </div>

            <nav aria-label="Navigazione paziente" className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
                <NavSectionLabel className="pt-0">Account</NavSectionLabel>
                {accountItems.map((item) => (
                    <SidebarItem
                        key={item.area}
                        icon={item.icon}
                        label={item.label}
                        active={mainArea === item.area}
                        onClick={() => selectArea(item.area)}
                    />
                ))}

                <NavSectionLabel>{t("clinical_record")}</NavSectionLabel>
                {clinicalItems.map((item) => (
                    <SidebarItem
                        key={item.area}
                        icon={item.icon}
                        label={item.label}
                        active={mainArea === item.area}
                        onClick={() => selectArea(item.area)}
                    />
                ))}
            </nav>

            <div className="space-y-1 border-t p-3">
                <div className="flex items-center gap-3 px-2 py-2">
                    <InitialsAvatar firstName={firstName} lastName={lastName} className="size-9 text-xs" />
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-foreground">{firstName} {lastName}</p>
                        <p className="truncate text-xs text-muted-foreground">{user?.email}</p>
                    </div>
                </div>
                <SidebarItem
                    icon={<LogOut />}
                    label={t("logout")}
                    danger
                    onClick={handleLogout}
                />
            </div>
        </div>
    );

    return (
        <div className="flex min-h-screen w-full bg-background">
            {/* Sidebar desktop */}
            <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r bg-sidebar lg:flex">
                {sidebar}
            </aside>

            <div className="flex min-w-0 flex-1 flex-col">
                {/* Header */}
                <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-md lg:px-8">
                    <div className="flex min-w-0 items-center gap-2">
                        <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon" className="-ml-1 lg:hidden" aria-label="Apri menu">
                                    <Menu className="size-5" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left" className="w-72 gap-0 bg-sidebar p-0 sm:max-w-xs">
                                <SheetTitle className="sr-only">Menu</SheetTitle>
                                <SheetDescription className="sr-only">{t("clinical_record")}</SheetDescription>
                                {sidebar}
                            </SheetContent>
                        </Sheet>
                        <div className="min-w-0">
                            <h1 className="truncate text-base font-semibold text-foreground">{activeLabel}</h1>
                            <p className="hidden truncate text-xs text-muted-foreground sm:block">{firstName} {lastName}</p>
                        </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                        <ThemeToggle />
                        <InitialsAvatar firstName={firstName} lastName={lastName} className="size-9 text-xs" />
                    </div>
                </header>

                {/* Contenuto principale */}
                <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
                    <div className="mx-auto w-full max-w-7xl space-y-6">
                        {sections[mainArea]}
                    </div>
                </main>
            </div>
        </div>
    );
}

// Componente riutilizzabile per voci della sidebar
function SidebarItem({
    icon,
    label,
    onClick,
    danger = false,
    active = false
}: {
    icon: React.ReactNode;
    label: string;
    onClick?: () => void;
    danger?: boolean;
    active?: boolean;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-current={active ? "page" : undefined}
            className={navItemClass({ active, danger })}
        >
            {icon}
            <span className="truncate">{label}</span>
        </button>
    );
}
