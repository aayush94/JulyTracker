"use client";

import { useEffect, useMemo, useState } from "react";
import type { Entries } from "@/lib/types";
import { HABITS, MONTH_NAME, YEAR, DAYS_IN_MONTH } from "@/lib/habits";
import {
  loadState,
  saveState,
  clearState,
  progressFor,
  monthPosition,
} from "@/lib/storage";
import QuoteBanner from "@/components/QuoteBanner";
import HabitCard from "@/components/HabitCard";
import NoteModal from "@/components/NoteModal";

export default function Page() {
  const [entries, setEntries] = useState<Entries>({});
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState<{ habitId: string; day: number } | null>(
    null
  );

  useEffect(() => {
    setEntries(loadState().entries);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) saveState({ entries });
  }, [entries, mounted]);

  const { today, phase } = monthPosition();
  const quoteDay = today ?? (phase === "before" ? 1 : DAYS_IN_MONTH);

  const overall = useMemo(() => {
    if (HABITS.length === 0) return 0;
    const sum = HABITS.reduce(
      (acc, h) => acc + progressFor(h, entries).value,
      0
    );
    return Math.round((sum / HABITS.length) * 100);
  }, [entries]);

  function toggleDone(habitId: string, day: number) {
    setEntries((prev) => {
      const habitDays = { ...(prev[habitId] || {}) };
      const cur = habitDays[day] || { done: false };
      habitDays[day] = { ...cur, done: !cur.done };
      return { ...prev, [habitId]: habitDays };
    });
  }

  function saveNote(habitId: string, day: number, note: string) {
    setEntries((prev) => {
      const habitDays = { ...(prev[habitId] || {}) };
      const cur = habitDays[day] || { done: false };
      habitDays[day] = { ...cur, note };
      return { ...prev, [habitId]: habitDays };
    });
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify({ entries }, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `july-${YEAR}-tracker.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function resetAll() {
    if (
      window.confirm(
        "Reset all progress for the month? This clears every check and note."
      )
    ) {
      clearState();
      setEntries({});
    }
  }

  const activeHabit = active
    ? HABITS.find((h) => h.id === active.habitId)
    : null;
  const activeEntry =
    active && activeHabit ? entries[active.habitId]?.[active.day] : undefined;

  if (!mounted) {
    return (
      <main className="relative z-10 mx-auto max-w-5xl px-4 py-10">
        <div className="h-8 w-40 animate-pulse rounded bg-white/5" />
      </main>
    );
  }

  return (
    <main className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-8 sm:px-6">
      {/* Header */}
      <header className="mb-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-medium uppercase tracking-[0.22em] text-text-lo">
              Discipline Tracker
            </div>
            <h1 className="font-display text-4xl font-bold tracking-tight text-text-hi sm:text-5xl">
              {MONTH_NAME}{" "}
              <span className="text-text-lo">{YEAR}</span>
            </h1>
            <p className="mt-1 text-sm text-text-mid">
              {phase === "during"
                ? `Day ${today} of ${DAYS_IN_MONTH}`
                : phase === "before"
                ? "Starts July 1 — get ready"
                : "Month complete"}
              {" · "}
              <span className="font-medium text-text-hi tabnum">
                {overall}% consistent
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={exportJson}
              className="rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-text-mid transition hover:border-line-strong hover:text-text-hi"
            >
              Export
            </button>
            <button
              onClick={resetAll}
              className="rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-text-mid transition hover:border-line-strong hover:text-text-hi"
            >
              Reset
            </button>
          </div>
        </div>
      </header>

      <div className="mb-6">
        <QuoteBanner todayDay={quoteDay} />
      </div>

      {/* Habit grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {HABITS.map((habit) => (
          <HabitCard
            key={habit.id}
            habit={habit}
            entries={entries}
            onToggle={toggleDone}
            onOpenNote={(hid, day) => setActive({ habitId: hid, day })}
          />
        ))}
      </div>

      <p className="mt-6 text-center text-xs text-text-lo">
        Tap a day to mark it done · tap the corner dot to add a note · saved
        automatically on this device
      </p>

      {active && activeHabit && (
        <NoteModal
          habit={activeHabit}
          day={active.day}
          entry={activeEntry}
          onToggleDone={() => toggleDone(active.habitId, active.day)}
          onSaveNote={(note) => saveNote(active.habitId, active.day, note)}
          onClose={() => setActive(null)}
        />
      )}
    </main>
  );
}
