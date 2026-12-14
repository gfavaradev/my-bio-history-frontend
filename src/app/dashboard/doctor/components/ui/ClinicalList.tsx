import * as React from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Mattoncini di presentazione per le liste cliniche del medico
   (allergie, vaccini, diagnosi, terapie). Solo markup e stile.
   ------------------------------------------------------------------ */

/** Toolbar sopra la lista: conteggio + bottone "Aggiungi". */
export function ClinicalListToolbar({
  count,
  addLabel,
  onAdd,
}: {
  count: number;
  addLabel: string;
  onAdd: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">{count}</span> {count === 1 ? "elemento" : "elementi"}
      </p>
      <Button type="button" size="sm" onClick={onAdd}>
        <Plus />
        {addLabel}
      </Button>
    </div>
  );
}

/** Riga/card di un elemento clinico. */
export function ClinicalListItem({
  icon,
  title,
  badge,
  description,
  meta,
  actions,
  children,
  className,
}: {
  icon: React.ReactNode;
  title: React.ReactNode;
  badge?: React.ReactNode;
  description?: React.ReactNode;
  meta?: React.ReactNode;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <li
      className={cn(
        "group flex flex-col gap-3 rounded-xl border bg-card p-4 transition-colors hover:border-primary/30 sm:flex-row sm:items-start sm:gap-4",
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 items-start gap-4">
        {icon}
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h4 className="font-semibold break-words text-foreground">{title}</h4>
            {badge}
          </div>
          {description && <p className="line-clamp-2 text-sm break-words text-muted-foreground">{description}</p>}
          {meta && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">{meta}</div>
          )}
          {children}
        </div>
      </div>
      {actions && (
        <div className="flex shrink-0 items-center justify-end gap-0.5 self-end opacity-70 transition-opacity group-hover:opacity-100 focus-within:opacity-100 sm:self-start">
          {actions}
        </div>
      )}
    </li>
  );
}

/** Voce della riga meta (icona piccola + testo). */
export function ClinicalMeta({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <Icon className="size-3.5 shrink-0" aria-hidden="true" />
      {children}
    </span>
  );
}

type PillTone = "primary" | "success" | "warning" | "info" | "destructive" | "muted";

const pillTones: Record<PillTone, string> = {
  primary: "bg-primary/10 text-primary",
  success: "bg-success/12 text-success",
  warning: "bg-warning/18 text-warning-foreground dark:text-warning",
  info: "bg-info/12 text-info",
  destructive: "bg-destructive/10 text-destructive",
  muted: "bg-muted text-muted-foreground",
};

/** Badge di stato/severità. */
export function StatusPill({
  tone = "muted",
  children,
  className,
}: {
  tone?: PillTone;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
        pillTones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Bottone azione solo-icona della riga (Eye / Pencil / Trash2). */
export function RowAction({
  label,
  danger = false,
  className,
  children,
  ...props
}: {
  label: string;
  danger?: boolean;
} & Omit<React.ComponentProps<typeof Button>, "variant" | "size" | "aria-label">) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={label}
      title={label}
      className={cn(
        "text-muted-foreground hover:text-foreground",
        danger && "text-destructive hover:bg-destructive/10 hover:text-destructive dark:hover:bg-destructive/15",
        className,
      )}
      {...props}
    >
      {children}
    </Button>
  );
}

/** Data breve in italiano, "-" se assente o non valida. */
export function formatClinicalDate(value: Date | string | null | undefined) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString("it-IT", { day: "2-digit", month: "short", year: "numeric" });
}

/** Pulsanti del footer delle modali, allineati a destra. */
export function ModalFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "mt-2 flex flex-col-reverse gap-2 border-t pt-4 sm:flex-row sm:items-center sm:justify-end",
        className,
      )}
    >
      {children}
    </div>
  );
}
