import { cn } from "@/lib/utils";

type DoctorHomeCardsProps = {
  label: string;
  active?: string;
  onClick?: () => void;
};

/** Voce del controllo segmentato (tab) della cartella clinica. */
export default function DoctorHomeCards({ active, label, onClick }: DoctorHomeCardsProps) {
  const isActive = active === label;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={cn(
        "inline-flex h-8 shrink-0 items-center justify-center rounded-lg px-3.5 text-sm font-medium whitespace-nowrap transition-all duration-200 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
        isActive
          ? "bg-card text-foreground shadow-sm dark:bg-accent"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      {label}
    </button>
  );
}
