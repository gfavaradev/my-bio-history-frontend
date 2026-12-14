import { LucideIcon } from "lucide-react";
import React from "react";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
type DoctorToolsSectionProps = {
  icon: LucideIcon;
  active?: boolean;
  activeColor?: string;
  label: string;
  onClick: () => void;
};
export default function DoctorToolsSection({
  icon: Icon,
  active = false,
  activeColor = "",
  label,
  onClick,
}: DoctorToolsSectionProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={onClick}
          aria-label={label}
          aria-pressed={active}
          className={cn(
            "inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:size-[18px]",
            active && cn("bg-primary/10 text-primary", activeColor),
          )}
        >
          <Icon aria-hidden="true" />
        </button>
      </TooltipTrigger>
      <TooltipContent side="bottom" sideOffset={6}>
        {label}
      </TooltipContent>
    </Tooltip>
  );
}
