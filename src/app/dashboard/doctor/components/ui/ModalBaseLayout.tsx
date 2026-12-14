"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type ModalBaseLayoutProps = {
  children: React.ReactNode;
  children2?: React.ReactNode;
  label?: string;
  className?: string;
  onClose: (v: boolean) => void;
};

export default function ModalBaseLayout({ children, children2, label, className, onClose }: ModalBaseLayoutProps) {
  const titleId = React.useId();
  const panelRef = React.useRef<HTMLDivElement>(null);

  // Escape chiude la modale (se l'evento non è già stato gestito, es. menu di una select aperto).
  React.useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && !e.defaultPrevented) onClose(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // Porta il focus nella modale all'apertura e lo restituisce alla chiusura.
  React.useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    panelRef.current?.focus({ preventScroll: true });
    return () => previouslyFocused?.focus?.({ preventScroll: true });
  }, []);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 p-4 backdrop-blur-sm animate-in fade-in dark:bg-background/70">
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={label ? titleId : undefined}
        tabIndex={-1}
        className={cn(
          "relative w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-2xl border bg-card p-6 text-card-foreground shadow-(--shadow-elevated) outline-none animate-in fade-in zoom-in-95",
          children2 && "max-w-3xl",
          className,
        )}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          {label ? (
            <h2 id={titleId} className="text-lg font-semibold text-foreground">
              {label}
            </h2>
          ) : (
            <span />
          )}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Chiudi"
            className="-mr-2 -mt-1.5 shrink-0 text-muted-foreground hover:text-foreground"
            onClick={() => onClose(false)}
          >
            <X />
          </Button>
        </div>

        {children2 ? (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="min-w-0">{children2}</div>
            <div className="flex min-w-0 flex-col gap-4">{children}</div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">{children}</div>
        )}
      </div>
    </div>,
    document.body,
  );
}
