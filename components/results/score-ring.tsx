export function ScoreRing({ value, label, size = "large" }: { value: number; label: string; size?: "large" | "small" }) {
  const dimensions = size === "large" ? "h-48 w-48 sm:h-56 sm:w-56" : "h-28 w-28";
  return (
    <div className={`relative grid shrink-0 place-items-center rounded-full bg-ivory ${dimensions}`} aria-label={`${label}: ${value} out of 100`} role="img">
      <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="46" fill="none" stroke="var(--stone)" strokeWidth="3" />
        <circle cx="50" cy="50" r="46" fill="none" pathLength="100" stroke="var(--clay-dark)" strokeDasharray={`${value} 100`} strokeLinecap="round" strokeWidth="3" />
      </svg>
      <div className="relative text-center"><p className={`${size === "large" ? "text-6xl" : "text-3xl"} font-display tracking-[-0.05em]`}>{value}</p><p className="mt-1 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-ink/45">Current score</p></div>
    </div>
  );
}
