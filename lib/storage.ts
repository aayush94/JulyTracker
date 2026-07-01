import type { Entries, Habit, TrackerState } from "./types";
import { YEAR, MONTH_INDEX, DAYS_IN_MONTH } from "./habits";

const STORAGE_KEY = "july-2026-discipline-tracker-v1";

export function loadState(): TrackerState {
  if (typeof window === "undefined") return { entries: {} };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { entries: {} };
    const parsed = JSON.parse(raw) as TrackerState;
    if (!parsed || typeof parsed !== "object" || !parsed.entries) {
      return { entries: {} };
    }
    return parsed;
  } catch {
    return { entries: {} };
  }
}

export function saveState(state: TrackerState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore quota / privacy errors */
  }
}

export function clearState(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

// ---- Date helpers ----------------------------------------------------------

// First weekday of the month, 0 = Sunday .. 6 = Saturday
export function firstWeekday(): number {
  return new Date(YEAR, MONTH_INDEX, 1).getDay();
}

// Returns the "today" day-of-month if we're currently inside the tracked month,
// else null. Also reports whether now is before or after the month.
export function monthPosition(now: Date = new Date()): {
  today: number | null;
  phase: "before" | "during" | "after";
} {
  const y = now.getFullYear();
  const m = now.getMonth();
  if (y < YEAR || (y === YEAR && m < MONTH_INDEX)) {
    return { today: null, phase: "before" };
  }
  if (y === YEAR && m === MONTH_INDEX) {
    return { today: now.getDate(), phase: "during" };
  }
  return { today: null, phase: "after" };
}

// A day is "future" (dimmed) only when we're inside the month and it's past today,
// or when the whole month is still upcoming.
export function isFutureDay(day: number, now: Date = new Date()): boolean {
  const { today, phase } = monthPosition(now);
  if (phase === "before") return true;
  if (phase === "after") return false;
  return today !== null && day > today;
}

// ---- Progress helpers ------------------------------------------------------

export function doneDaysFor(habitId: string, entries: Entries): number[] {
  const days = entries[habitId] || {};
  return Object.keys(days)
    .map(Number)
    .filter((d) => days[d]?.done)
    .sort((a, b) => a - b);
}

export function countDone(habitId: string, entries: Entries): number {
  return doneDaysFor(habitId, entries).length;
}

// Longest run of consecutive completed days across the whole month.
export function longestStreak(habitId: string, entries: Entries): number {
  const done = new Set(doneDaysFor(habitId, entries));
  let best = 0;
  let run = 0;
  for (let d = 1; d <= DAYS_IN_MONTH; d++) {
    if (done.has(d)) {
      run += 1;
      best = Math.max(best, run);
    } else {
      run = 0;
    }
  }
  return best;
}

// Current streak: consecutive completed days ending on `endDay` (defaults to today
// or the last day of the month if the month is over).
export function currentStreak(
  habitId: string,
  entries: Entries,
  endDay: number
): number {
  const done = new Set(doneDaysFor(habitId, entries));
  let run = 0;
  for (let d = endDay; d >= 1; d--) {
    if (done.has(d)) run += 1;
    else break;
  }
  return run;
}

// Progress value 0..1 and the headline metric for a habit.
export function progressFor(
  habit: Habit,
  entries: Entries
): { value: number; current: number; label: string } {
  if (habit.goalType === "streak") {
    const best = longestStreak(habit.id, entries);
    return {
      value: Math.min(best / habit.target, 1),
      current: best,
      label: `${best} / ${habit.target} ${habit.unit}`,
    };
  }
  const done = countDone(habit.id, entries);
  return {
    value: Math.min(done / habit.target, 1),
    current: done,
    label: `${done} / ${habit.target} ${habit.unit}`,
  };
}

export function noteCount(habitId: string, entries: Entries): number {
  const days = entries[habitId] || {};
  return Object.values(days).filter((e) => e.note && e.note.trim().length > 0)
    .length;
}
