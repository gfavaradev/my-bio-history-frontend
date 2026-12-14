import {
  Calendar,
  ChartLine,
  FilePen,
  Home,
  LogOut,
  MessageSquare,
  NotebookPen,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
} from "lucide-react";
import { SidebarItem } from "./SidebarItem";
import { useRouter } from "next/navigation";
import { logout } from "@/lib/api/auth";
import { useDoctor } from "../shared/DoctorProvider";
import { useTranslation } from "@/components/language-provider";
import { Logo } from "@/components/brand/logo";
import { InitialsAvatar, navItemClass } from "@/components/dashboard/primitives";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

/** Sidebar desktop (>= lg). Su mobile la stessa navigazione vive nello Sheet dell'header. */
export default function SidebarDoctor() {
  const { toggleSideBar, setToggleSideBar } = useDoctor();

  return (
    <aside
      id="sidebarDoctor"
      className={cn(
        "sticky top-0 hidden h-screen shrink-0 flex-col overflow-hidden border-r bg-sidebar text-sidebar-foreground transition-[width] duration-300 ease-in-out lg:flex",
        toggleSideBar ? "w-64" : "w-[72px]",
      )}
    >
      <DoctorSidebarContent collapsed={!toggleSideBar} onToggle={() => setToggleSideBar(!toggleSideBar)} />
    </aside>
  );
}

type DoctorSidebarContentProps = {
  /** Mostra solo le icone (sidebar compressa) */
  collapsed?: boolean;
  /** Chiamata dopo la selezione di una voce (es. per chiudere lo Sheet mobile) */
  onNavigate?: () => void;
  /** Se presente mostra il bottone comprimi/espandi */
  onToggle?: () => void;
};

/** Contenuto della sidebar medico: logo, voci di navigazione e blocco utente. */
export function DoctorSidebarContent({ collapsed = false, onNavigate, onToggle }: DoctorSidebarContentProps) {
  const { doctor, loading, currentView, setCurrentView } = useDoctor();
  const { t } = useTranslation();
  const router = useRouter();
  const open = !collapsed;

  // I cookie access_token/refresh_token sono HttpOnly: solo il backend può cancellarli.
  // Prima si cancellava un cookie "token" lato client e la sessione da medico restava attiva.
  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error("[Logout] errore", err);
    } finally {
      router.push("/auth");
    }
  };

  function go(view: string) {
    setCurrentView(view);
    onNavigate?.();
  }

  const toggleLabel = collapsed ? "Espandi menu" : "Comprimi menu";

  const logoutButton = (
    <button
      type="button"
      onClick={handleLogout}
      aria-label={t("logout")}
      title={open ? t("logout") : undefined}
      className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors outline-none hover:bg-destructive/10 hover:text-destructive focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:size-[18px]"
    >
      <LogOut />
    </button>
  );

  return (
    <>
      {/* Logo */}
      <div className={cn("flex h-16 shrink-0 items-center border-b", collapsed ? "justify-center px-0" : "px-5")}>
        <Logo href="/" iconOnly={collapsed} />
      </div>

      {/* Navigazione */}
      <nav aria-label="Navigazione medico" className="flex-1 space-y-1 overflow-x-hidden overflow-y-auto px-3 py-4">
        <SidebarItem active={currentView === "home"} onClick={() => go("home")} open={open} icon={<Home />} label={t("home")} />
        <SidebarItem
          active={currentView === "allegato E"}
          onClick={() => go("allegato E")}
          open={open}
          icon={<FilePen />}
          label={t("allegato_e")}
        />
        <SidebarItem
          active={currentView === "ricette"}
          onClick={() => go("ricette")}
          open={open}
          icon={<NotebookPen />}
          label={t("recipes")}
        />
        <SidebarItem
          active={currentView === "report"}
          onClick={() => go("report")}
          open={open}
          icon={<ChartLine />}
          label={t("reports")}
        />
        <SidebarItem
          active={currentView === "calendar"}
          onClick={() => go("calendar")}
          open={open}
          icon={<Calendar />}
          label={t("calendar")}
        />
        <SidebarItem
          active={currentView === "messages"}
          onClick={() => go("messages")}
          open={open}
          icon={<MessageSquare />}
          label={t("messages")}
        />

        <div aria-hidden="true" className="mx-3 my-3 h-px bg-sidebar-border" />

        <SidebarItem
          active={currentView === "settings"}
          onClick={() => go("settings")}
          open={open}
          icon={<Settings />}
          label={t("settings")}
        />
      </nav>

      {/* Comprimi + utente */}
      <div className="shrink-0 space-y-2 border-t p-3">
        {onToggle && (
          <button
            type="button"
            onClick={onToggle}
            aria-label={toggleLabel}
            aria-expanded={open}
            aria-controls="sidebarDoctor"
            title={toggleLabel}
            className={navItemClass({ collapsed })}
          >
            {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
            {open && <span className="min-w-0 truncate">{toggleLabel}</span>}
          </button>
        )}

        <div className={cn("flex items-center gap-3 rounded-xl", collapsed ? "flex-col gap-2 py-1" : "bg-muted/60 p-2")}>
          {loading ? (
            <Skeleton className="size-9 shrink-0 rounded-full" />
          ) : (
            <InitialsAvatar firstName={doctor?.firstName} lastName={doctor?.lastName} className="size-9 text-xs" />
          )}

          {open && (
            <div className="min-w-0 flex-1">
              {loading ? (
                <div className="space-y-1.5">
                  <Skeleton className="h-3.5 w-28" />
                  <Skeleton className="h-3 w-20" />
                </div>
              ) : (
                <>
                  <p className="truncate text-sm font-semibold text-foreground">
                    Dott. {doctor?.firstName} {doctor?.lastName}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">{doctor?.specialization || "Medico"}</p>
                </>
              )}
            </div>
          )}

          {open ? (
            logoutButton
          ) : (
            <Tooltip>
              <TooltipTrigger asChild>{logoutButton}</TooltipTrigger>
              <TooltipContent side="right" sideOffset={10}>
                {t("logout")}
              </TooltipContent>
            </Tooltip>
          )}
        </div>
      </div>
    </>
  );
}
