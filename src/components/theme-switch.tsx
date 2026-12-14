"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Pulsante tema riutilizzabile (es. in navbar o header). */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Attiva tema chiaro" : "Attiva tema scuro"}
      title={isDark ? "Tema chiaro" : "Tema scuro"}
      className={cn(
        "relative inline-flex size-9 items-center justify-center rounded-full border bg-card/80 text-foreground backdrop-blur transition-colors hover:bg-accent focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:outline-none",
        className,
      )}
    >
      <Sun className="size-4 scale-100 rotate-0 transition-transform duration-300 dark:scale-0 dark:-rotate-90" />
      <Moon className="absolute size-4 scale-0 rotate-90 transition-transform duration-300 dark:scale-100 dark:rotate-0" />
    </button>
  );
}

/**
 * Pulsante flottante globale, montato nel layout principale.
 * Navbar pubblica e header delle dashboard hanno già il loro <ThemeToggle />,
 * quindi quello flottante compare solo nelle pagine senza header (es. /auth).
 */
export default function ThemeSwitch() {
  const pathname = usePathname() ?? "";
  const hasOwnToggle = pathname === "/" || pathname.startsWith("/contatti") || pathname.startsWith("/dashboard");
  if (hasOwnToggle) return null;

  return <ThemeToggle className="fixed right-4 bottom-4 z-50 size-10 shadow-(--shadow-elevated)" />;
}
