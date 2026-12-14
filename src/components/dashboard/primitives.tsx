import * as React from "react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Primitive UI condivise dalle dashboard (paziente, medico, admin).
   Usale per mantenere titoli, stati vuoti e navigazione coerenti.
   ------------------------------------------------------------------ */

type PageHeaderProps = {
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
};

/** Titolo di sezione: icona opzionale, titolo, sottotitolo e azioni a destra. */
export function PageHeader({ title, description, icon, actions, className }: PageHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between", className)}>
      <div className="flex items-start gap-3.5">
        {icon && <IconBadge className="mt-0.5">{icon}</IconBadge>}
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">{title}</h2>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

type Tone = "primary" | "brand" | "success" | "warning" | "info" | "destructive" | "muted";

const toneClasses: Record<Tone, string> = {
  primary: "bg-primary/10 text-primary",
  brand: "bg-brand/15 text-brand dark:text-brand",
  success: "bg-success/12 text-success",
  warning: "bg-warning/18 text-warning-foreground dark:text-warning",
  info: "bg-info/12 text-info",
  destructive: "bg-destructive/10 text-destructive",
  muted: "bg-muted text-muted-foreground",
};

/** Quadratino colorato che contiene un'icona lucide. */
export function IconBadge({
  children,
  tone = "primary",
  size = "md",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-xl",
        size === "sm" && "size-8 [&_svg]:size-4",
        size === "md" && "size-10 [&_svg]:size-5",
        size === "lg" && "size-12 [&_svg]:size-6",
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Stato vuoto: da usare al posto di testi in corsivo grigio. */
export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed bg-muted/40 px-6 py-12 text-center",
        className,
      )}
    >
      {icon && (
        <IconBadge tone="muted" size="lg">
          {icon}
        </IconBadge>
      )}
      <div className="space-y-1">
        <p className="font-semibold text-foreground">{title}</p>
        {description && <p className="mx-auto max-w-sm text-sm text-muted-foreground">{description}</p>}
      </div>
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

/** Card statistica compatta (numero + etichetta). */
export function StatCard({
  icon,
  label,
  value,
  hint,
  tone = "primary",
  onClick,
  className,
}: {
  icon?: React.ReactNode;
  label: React.ReactNode;
  value: React.ReactNode;
  hint?: React.ReactNode;
  tone?: Tone;
  onClick?: () => void;
  className?: string;
}) {
  const Comp = onClick ? "button" : "div";
  return (
    <Comp
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={cn(
        "surface flex items-center gap-4 p-4 text-left",
        onClick &&
          "transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-(--shadow-elevated) focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:outline-none",
        className,
      )}
    >
      {icon && <IconBadge tone={tone}>{icon}</IconBadge>}
      <div className="min-w-0">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <p className="text-2xl font-bold tracking-tight text-foreground">{value}</p>
        {hint && <p className="truncate text-xs text-muted-foreground">{hint}</p>}
      </div>
    </Comp>
  );
}

/**
 * Classi per una voce di navigazione laterale.
 * Funziona sia con <button> sia con <Link>.
 */
export function navItemClass({
  active = false,
  danger = false,
  collapsed = false,
}: {
  active?: boolean;
  danger?: boolean;
  collapsed?: boolean;
} = {}) {
  return cn(
    "group/nav relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors outline-none focus-visible:ring-ring/50 focus-visible:ring-[3px] [&_svg]:size-[18px] [&_svg]:shrink-0",
    collapsed && "justify-center px-0",
    danger
      ? "text-destructive hover:bg-destructive/10"
      : active
        ? "bg-primary/10 text-primary dark:bg-primary/15"
        : "text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
  );
}

/** Etichetta di gruppo nella sidebar. */
export function NavSectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("px-3 pt-4 pb-1.5 text-[11px] font-semibold tracking-wider text-muted-foreground/80 uppercase", className)}>
      {children}
    </p>
  );
}

/** Avatar con iniziali (sostituisce immagini segnaposto). */
export function InitialsAvatar({
  firstName,
  lastName,
  className,
}: {
  firstName?: string | null;
  lastName?: string | null;
  className?: string;
}) {
  const initials = `${firstName?.[0] ?? ""}${lastName?.[0] ?? ""}`.toUpperCase() || "?";
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/80 to-primary text-sm font-semibold text-primary-foreground",
        className,
      )}
    >
      {initials}
    </span>
  );
}
