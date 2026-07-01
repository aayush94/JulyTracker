import type { Habit } from "./types";

// July 2026
export const YEAR = 2026;
export const MONTH_INDEX = 6; // 0-based: June=5, July=6
export const MONTH_NAME = "July";
export const DAYS_IN_MONTH = 31;

export const HABITS: Habit[] = [
  {
    id: "gym",
    name: "Gym Sessions",
    emoji: "🏋️",
    color: "#F59E42",
    goalType: "count",
    target: 20,
    unit: "sessions",
    blurb: "Show up and put in the work.",
  },
  {
    id: "supplements",
    name: "Creatine, Protein & Supplements",
    emoji: "💊",
    color: "#34D399",
    goalType: "days",
    target: 25,
    unit: "days",
    blurb: "Stay fueled — take them daily.",
  },
  {
    id: "water",
    name: "3L Water",
    emoji: "💧",
    color: "#60A5FA",
    goalType: "days",
    target: DAYS_IN_MONTH,
    unit: "days",
    blurb: "Hit 3 litres, every single day.",
  },
  {
    id: "reset",
    name: "21-Day Reset Challenge · Open",
    emoji: "🧘",
    color: "#A78BFA",
    goalType: "streak",
    target: 21,
    unit: "day streak",
    blurb: "Consecutive days — keep the chain unbroken.",
  },
  {
    id: "meals",
    name: "Home-Cooked Meals",
    emoji: "🍳",
    color: "#FB7185",
    goalType: "count",
    target: 15,
    unit: "meals",
    blurb: "Cook it yourself, eat better.",
  },
  {
    id: "pitches",
    name: "Product Pitches",
    emoji: "🎯",
    color: "#38BDF8",
    goalType: "count",
    target: 10,
    unit: "pitches",
    blurb: "Get the reps in — pitch and refine.",
  },
];
