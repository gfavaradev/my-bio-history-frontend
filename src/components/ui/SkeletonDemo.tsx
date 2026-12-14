import { Skeleton } from "@/components/ui/skeleton"
export function SkeletonDemo() {
  return (
    <div className="flex w-full items-center gap-3 px-3 py-2.5">
      <Skeleton className="size-10 shrink-0 rounded-full" />
      <div className="w-full min-w-0 space-y-2">
        <Skeleton className="h-3.5 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
  )
}
