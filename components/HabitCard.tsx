"use client";

import type { DayEntry, Entries, Habit } from "@/lib/types";
import {
  progressFor,
  noteCount,
  currentStreak,
  longestStreak,
  monthPosition,
} from "@/lib/storage";
import { DAYS_IN_MONTH } from "@/lib/habits";
import ProgressBar from "./ProgressBar";
import MonthCalendar from "./MonthCalendar";

export default function HabitCard({
  habit,
  entries,
  onToggle,
  onOpenNote,
}: {
  habit: Habit;
  entries: Entries;
  onToggle: (habitId: string, day: number) => void;
  onOpenNote: (habitId: string, day: number) => void;
}) {
  const days: Record<number, DayEntry> = entries[habit.id] || {};
  const prog = progressFor(habit, entries);
  const complete = prog.value >= 1;
  const notes = noteCount(habit.id, entries);

  const { today } = monthPosition();
  const endDay = today ?? DAYS_IN_MONTH;
  const streakNow = currentStreak(habit.id, entries, endDay);
  const streakBest = longestStreak(habit.id, entries);

  return (
    <section
      className="relative overflow-hidden rounded-card border border-line bg-surface p-5"
      style={{ boxShadow: complete ? `inset 0 0 0 1px ${habit.color}55` : undefined }}
    >
      {/* accent hairline top */}
      <div
        className="absolute inset-x-0 top-0 h-[3px]"
        style={{
          background: `linear-gradient(90deg, ${habit.color}, ${habit.color}22)`,
        }}
      />

      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg"
            style={{ background: `${habit.color}1F` }}
          >
            {habit.emoji}
          </div>
          <div>
            <h2 className="font-display text-[15px] font-semibold leading-tight text-text-hi">
              {habit.name}
            </h2>
            <p className="mt-0.5 text-xs text-text-mid">{habit.blurb}</p>
          </div>
        </div>
        {complete && (
          <span
            className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
            style={{ background: `${habit.color}22`, color: habit.color }}
          >
            Goal met
          </span>
        )}
      </div>

      <div className="mb-4">
        <div className="mb-1.5 flex items-baseline justify-between">
          <span
            className="font-display text-2xl font-bold tabnum"
            style={{ color: habit.color }}
          >
            {prog.current}
            <span className="ml-1 text-sm font-medium text-text-lo">
              / {habit.target} {habit.unit}
            </span>
          </span>
          <span className="text-xs font-medium tabnum text-text-mid">
            {Math.round(prog.value * 100)}%
          </span>
        </div>
        <ProgressBar value={prog.value} color={habit.color} />
      </div>

      <MonthCalendar
        habit={habit}
        days={days}
        onToggle={(day) => onToggle(habit.id, day)}
        onOpenNote={(day) => onOpenNote(habit.id, day)}
      />

      <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs text-text-mid">
        {habit.goalType === "streak" ? (
          <span>
            <span className="tabnum font-semibold text-text-hi">
              {streakNow}
            </span>{" "}
            current ·{" "}
            <span className="tabnum font-semibold text-text-hi">
              {streakBest}
            </span>{" "}
            best streak
          </span>
        ) : (
          <span>
            <span className="tabnum font-semibold text-text-hi">
              {streakBest}
            </span>{" "}
            day best streak
          </span>
        )}
        <span>{notes > 0 ? `${notes} note${notes > 1 ? "s" : ""}` : "—"}</span>
      </div>
    </section>
  );
}
