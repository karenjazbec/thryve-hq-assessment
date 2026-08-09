export function PillarMark({ number, compact = false }: { number: string; compact?: boolean }) {
  return (
    <div className={`flex shrink-0 items-center gap-3 text-[0.72rem] font-bold tracking-[0.16em] text-clay-dark ${compact ? "w-12" : "w-14"}`} aria-hidden="true">
      <span>{number}</span><span className="h-px flex-1 bg-stone" />
    </div>
  );
}
