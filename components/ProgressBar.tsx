"use client";

export default function ProgressBar({
  value,
  color,
}: {
  value: number; // 0..1
  color: string;
}) {
  const pct = Math.round(Math.min(Math.max(value, 0), 1) * 100);
  const complete = pct >= 100;
  return (
    <div
      className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]"
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full transition-[width] duration-500 ease-out"
        style={{
          width: `${pct}%`,
          background: complete
            ? color
            : `linear-gradient(90deg, ${color}99, ${color})`,
          boxShadow: pct > 0 ? `0 0 12px ${color}66` : "none",
        }}
      />
    </div>
  );
}
