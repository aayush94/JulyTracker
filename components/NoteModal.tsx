"use client";

import { useEffect, useRef, useState } from "react";
import type { DayEntry, Habit } from "@/lib/types";
import { MONTH_NAME, YEAR, MONTH_INDEX } from "@/lib/habits";

const WEEKDAY = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export default function NoteModal({
  habit,
  day,
  entry,
  onToggleDone,
  onSaveNote,
  onClose,
}: {
  habit: Habit;
  day: number;
  entry: DayEntry | undefined;
  onToggleDone: () => void;
  onSaveNote: (note: string) => void;
  onClose: () => void;
}) {
  const [note, setNote] = useState(entry?.note ?? "");
  const done = entry?.done ?? false;
  const textRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const weekday =
    WEEKDAY[new Date(YEAR, MONTH_INDEX, day).getDay()];

  function handleClose() {
    onSaveNote(note.trim());
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm sm:items-center"
      onClick={handleClose}
    >
      <div
        className="animate-fade-in w-full max-w-md rounded-2xl border border-line-strong bg-surface-2 p-5 shadow-2xl"
        style={{ boxShadow: `0 20px 60px -20px ${habit.color}55` }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <div className="text-xs uppercase tracking-[0.14em] text-text-lo">
              {weekday}
            </div>
            <div className="font-display text-lg font-semibold text-text-hi">
              {MONTH_NAME} {day}, {YEAR}
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-sm text-text-mid">
              <span>{habit.emoji}</span>
              <span>{habit.name}</span>
            </div>
          </div>
          <button
            aria-label="Close"
            onClick={handleClose}
            className="rounded-lg px-2 py-1 text-text-lo transition hover:bg-white/5 hover:text-text-hi"
          >
            ✕
          </button>
        </div>

        <button
          onClick={onToggleDone}
          className="mb-4 flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 font-display text-sm font-semibold transition"
          style={
            done
              ? {
                  background: habit.color,
                  borderColor: habit.color,
                  color: "#0D1013",
                }
              : {
                  background: "transparent",
                  borderColor: "rgba(255,255,255,0.16)",
                  color: "#EDF1F3",
                }
          }
        >
          {done ? "✓ Marked done" : "Mark as done"}
        </button>

        <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-text-lo">
          Note
        </label>
        <textarea
          ref={textRef}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="How did it go? Weights, reps, wins, blockers…"
          rows={3}
          className="w-full resize-none rounded-xl border border-line bg-ink/60 p-3 text-sm text-text-hi placeholder:text-text-lo focus:border-line-strong focus:outline-none"
        />

        <div className="mt-4 flex justify-end gap-2">
          <button
            onClick={handleClose}
            className="rounded-lg px-4 py-2 text-sm font-medium text-text-mid transition hover:bg-white/5 hover:text-text-hi"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
