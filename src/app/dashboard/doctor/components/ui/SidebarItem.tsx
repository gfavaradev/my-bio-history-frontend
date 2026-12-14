import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { ReactNode } from "react";
import { navItemClass } from "@/components/dashboard/primitives";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

type SidebarItemProps = {
  icon: ReactNode;
  className?: string;
  label: string;
  open: boolean;
  active?: boolean;
  onClick?: () => void;
};

export function SidebarItem({ icon, className, label, open, active, onClick }: SidebarItemProps) {
  const button = (
    <button
      type="button"
      onClick={onClick}
      aria-label={open ? undefined : label}
      aria-current={active ? "page" : undefined}
      className={cn(navItemClass({ active, collapsed: !open }), className)}
    >
      {active && open && (
        <span aria-hidden="true" className="absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-primary" />
      )}
      {icon}
      {open && (
        <motion.span
          initial={{ opacity: 0, x: -4 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2, delay: 0.08, ease: "easeOut" }}
          className="min-w-0 truncate"
        >
          {label}
        </motion.span>
      )}
    </button>
  );

  if (open) return button;

  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent side="right" sideOffset={10}>
        {label}
      </TooltipContent>
    </Tooltip>
  );
}
