"use client";

import { addDays, getWeekDays, startWeek } from "@/lib/calendar";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";


export default function WeekDebug() {
  const [anchorDate, setAnchorDate] = useState(new Date());

  const weekStart = startWeek(anchorDate);
  const days = getWeekDays(weekStart);

  return (
    <div className="surface space-y-4 p-5 text-sm">
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={() => setAnchorDate(d => addDays(d, -7))}>
          <ChevronLeft />
          settimana prima
        </Button>

        <Button variant="outline" size="sm" onClick={() => setAnchorDate(d => addDays(d, 7))}>
          settimana dopo
          <ChevronRight />
        </Button>
      </div>

      <dl className="grid gap-2 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Anchor date:</dt>
          <dd className="font-medium text-foreground">{anchorDate.toDateString()}</dd>
        </div>

        <div>
          <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Lunedì:</dt>
          <dd className="font-medium text-foreground">{weekStart.toDateString()}</dd>
        </div>
      </dl>

      <ul className="divide-y rounded-xl border">
        {days.map(d => (
          <li key={d.toISOString()} className="px-3 py-2 text-foreground tabular-nums">
            {d.toDateString()}
          </li>
        ))}
      </ul>
    </div>
  );
}
