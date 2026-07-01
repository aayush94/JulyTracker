export type GoalType = "count" | "days" | "streak";

export interface Habit {
  id: string;
  name: string;
  emoji: string;
  color: string; // accent hex
  goalType: GoalType;
  target: number;
  unit: string; // e.g. "sessions", "days", "meals"
  blurb: string; // short one-line description
}

export interface DayEntry {
  done: boolean;
  note?: string;
}

// entries[habitId][dayOfMonth] = DayEntry
export type Entries = Record<string, Record<number, DayEntry>>;

export interface TrackerState {
  entries: Entries;
}
