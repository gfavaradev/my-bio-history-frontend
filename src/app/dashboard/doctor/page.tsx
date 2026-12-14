"use client";
import { ChartLine, MessageSquare, NotebookPen } from "lucide-react";
import DoctorHome from "./components/home/DoctorHome";
import { useDoctor } from "./components/shared/DoctorProvider";
import DoctorAllegatoE from "./components/allegatoE/DoctorAllegatoE";
import DashboardSettings from "@/components/dashboard/Settings";
import Calendar from "./components/calendar/Calendar";
import { EmptyState, PageHeader } from "@/components/dashboard/primitives";
import { useTranslation } from "@/components/language-provider";

/** Segnaposto per le sezioni non ancora disponibili (solo presentazione). */
function ComingSoon({ title, icon }: { title: string; icon: React.ReactNode }) {
  return (
    <>
      <PageHeader title={title} icon={icon} />
      <EmptyState
        icon={icon}
        title="In arrivo"
        description="Stiamo lavorando a questa sezione: sarà disponibile a breve."
        className="py-20"
      />
    </>
  );
}

export default function HomeDoctor() {
  const currentView = useDoctor().currentView;
  const { t } = useTranslation();

  return (
    <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto w-full max-w-7xl space-y-6" id="rightside">
        {currentView === "home" ? (
          <DoctorHome />
        ) : currentView === "allegato E" ? (
          <DoctorAllegatoE />
        ) : currentView === "settings" ? (
          <DashboardSettings />
        ) : currentView === "calendar" ? (
          <Calendar />
        ) : currentView === "ricette" ? (
          <ComingSoon title={t("recipes")} icon={<NotebookPen />} />
        ) : currentView === "report" ? (
          <ComingSoon title={t("reports")} icon={<ChartLine />} />
        ) : currentView === "messages" ? (
          <ComingSoon title={t("messages")} icon={<MessageSquare />} />
        ) : (
          ""
        )}
      </div>
    </main>
  );
}
