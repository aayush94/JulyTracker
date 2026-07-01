"use client";

import { useState } from "react";
import { quoteForDay } from "@/lib/quotes";
import { DAYS_IN_MONTH, MONTH_NAME } from "@/lib/habits";

export default function QuoteBanner({ todayDay }: { todayDay: number }) {
  const [day, setDay] = useState(todayDay);
  const quote = quoteForDay(day);
  const isToday = day === todayDay;

  const move = (delta: number) => {
    setDay((d) => {
      const next = d + delta;
      if (next < 1) return DAYS_IN_MONTH;
      if (next > DAYS_IN_MONTH) return 1;
      return next;
    });
  };

  return (
    <div className="rounded-card border border-line bg-surface/70 p-5 backdrop-blur">
      <div className="mb-2 flex items-center gap-2">
        <button
          onClick={() => move(-1)}
          aria-label="Previous day quote"
          className="rounded-md px-1.5 py-0.5 text-text-lo transition hover:bg-white/5 hover:text-text-hi"
        >
          ‹
        </button>
        <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-text-lo">
          {MONTH_NAME} {day}
          {isToday && (
            <span className="ml-1.5 rounded-full bg-white/10 px-1.5 py-0.5 text-[9px] text-text-mid">
              today
            </span>
          )}
        </span>
        <button
          onClick={() => move(1)}
          aria-label="Next day quote"
          className="rounded-md px-1.5 py-0.5 text-text-lo transition hover:bg-white/5 hover:text-text-hi"
        >
          ›
        </button>
        {!isToday && (
          <button
            onClick={() => setDay(todayDay)}
            className="ml-auto text-[11px] text-text-lo underline-offset-2 transition hover:text-text-hi hover:underline"
          >
            back to today
          </button>
        )}
      </div>
      <blockquote className="font-display text-lg font-medium leading-snug text-text-hi sm:text-xl">
        &ldquo;{quote.text}&rdquo;
      </blockquote>
      <cite className="mt-1.5 block text-sm not-italic text-text-mid">
        — {quote.author}
      </cite>
    </div>
  );
}
