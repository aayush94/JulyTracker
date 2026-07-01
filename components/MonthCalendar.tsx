"use client";

import type { DayEntry, Habit } from "@/lib/types";
import { DAYS_IN_MONTH } from "@/lib/habits";
import { firstWeekday, isFutureDay, monthPosition } from "@/lib/storage";

const WEEK = ["S", "M", "T", "W", "T", "F", "S"];

export default function MonthCalendar({
  habit,
  days,
  onToggle,
  onOpenNote,
}: {
  habit: Habit;
  days: Record<number, DayEntry>;
  onToggle: (day: number) => void;
  onOpenNote: (day: number) => void;
}) {
  const lead = firstWeekday();
  const { today } = monthPosition();
  const cells: (number | null)[] = [];
  for (let i = 0; i < lead; i++) cells.push(null);
  for (let d = 1; d <= DAYS_IN_MONTH; d++) cells.push(d);

  return (
    <div>
      <div className="mb-1.5 grid grid-cols-7 gap-1.5">
        {WEEK.map((w, i) => (
          <div
            key={i}
            className="text-center text-[10px] font-medium uppercase tracking-wide text-text-lo"
          >
            {w}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {cells.map((day, i) => {
          if (day === null) return <div key={`b${i}`} />;
          const entry = days[day];
          const done = entry?.done ?? false;
          const hasNote = !!entry?.note && entry.note.trim().length > 0;
          const future = isFutureDay(day);
          const isToday = today === day;

          return (
            <div key={day} className="relative aspect-square">
              <button
                onClick={() => onToggle(day)}
                aria-label={`${habit.name}, day ${day}${done ? ", done" : ""}`}
                aria-pressed={done}
                className="group flex h-full w-full items-center justify-center rounded-lg border text-xs font-medium tabnum transition-colors"
                style={{
                  background: done ? habit.color : "rgba(255,255,255,0.03)",
                  borderColor: isToday
                    ? habit.color
                    : done
                    ? habit.color
                    : "rgba(255,255,255,0.07)",
                  color: done ? "#0D1013" : future ? "#5A646D" : "#C4CCD3",
                  opacity: future && !done ? 0.55 : 1,
                  boxShadow: isToday ? `0 0 0 1.5px ${habit.color}` : "none",
                }}
              >
                <span className={done ? "animate-pop" : ""}>{day}</span>
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenNote(day);
                }}
                aria-label={`Add note for day ${day}`}
                className="absolute right-0.5 top-0.5 h-2 w-2 rounded-full transition"
                style={{
                  background: hasNote
                    ? done
                      ? "rgba(13,16,19,0.85)"
                      : habit.color
                    : "transparent",
                  border: hasNote
                    ? "none"
                    : "1px solid rgba(255,255,255,0.22)",
                }}
                title={hasNote ? "Edit note" : "Add note"}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
