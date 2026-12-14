import { cn } from "@/lib/utils";

type LegendColorsProps = {
    label: string,
    color: string,
}
export default function LegendColors({ label, color }: LegendColorsProps) {

    return (
        <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className={cn("size-3 shrink-0 rounded-full ring-4 ring-muted", color)} />
            <p className="text-sm text-foreground">{label}</p>
        </div>
    )
}
