"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export const navLinks = [
  { label: "Chi siamo", href: "/#chi-siamo", section: "chi-siamo" },
  { label: "Come funziona", href: "/#come-funziona", section: "come-funziona" },
  { label: "Servizi", href: "/#servizi", section: "servizi" },
  { label: "FAQ", href: "/#faq", section: "faq" },
  { label: "Contatti", href: "/contatti" },
];

/** Restituisce l'id della sezione della home attualmente al centro dello schermo. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) {
      setActive(null);
      return;
    }

    const ids = ["chi-siamo", "come-funziona", "servizi", "per-chi", "faq"];
    const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) setActive(visible[0].target.id);
        else if (window.scrollY < window.innerHeight * 0.5) setActive(null);
      },
      // Una sezione è "attiva" quando attraversa la fascia centrale del viewport
      { rootMargin: "-45% 0px -50% 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [enabled]);

  return active;
}

type NavMenuProps = {
  className?: string;
  orientation?: "horizontal" | "vertical";
  onNavigate?: () => void;
};

export const NavMenu = ({ className, orientation = "horizontal", onNavigate }: NavMenuProps) => {
  const pathname = usePathname();
  const activeSection = useActiveSection(pathname === "/");
  const vertical = orientation === "vertical";

  return (
    <nav aria-label="Navigazione principale" className={className}>
      <ul className={cn("flex", vertical ? "flex-col gap-1" : "items-center gap-0.5")}>
        {navLinks.map(({ label, href, section }) => {
          const active = section ? pathname === "/" && activeSection === section : pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={onNavigate}
                aria-current={active ? (section ? "location" : "page") : undefined}
                className={cn(
                  "focus-visible:ring-ring/50 relative block rounded-lg font-medium outline-none transition-colors focus-visible:ring-[3px]",
                  vertical ? "px-3 py-2.5 text-base" : "px-3.5 py-2 text-sm",
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground",
                  !vertical && !active && "hover:bg-accent/60",
                  vertical && active && "bg-primary/10",
                )}
              >
                {label}
                {!vertical && (
                  <span
                    aria-hidden
                    className={cn(
                      "bg-primary absolute inset-x-3.5 -bottom-[13px] h-0.5 rounded-full transition-opacity duration-200",
                      active ? "opacity-100" : "opacity-0",
                    )}
                  />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
