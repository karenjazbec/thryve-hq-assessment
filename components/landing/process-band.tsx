const steps = [
  ["01", "Assess", "Establish a structured view across the four infrastructure areas."],
  ["02", "Interpret", "Translate approved assessment inputs into a clear, human-reviewed report."],
  ["03", "Prioritize", "Organize approved priorities into a practical 30/60/90-day view."],
] as const;

export function ProcessBand() {
  return (
    <section className="bg-brown-deep py-20 text-paper lg:py-24">
      <div className="container-shell">
        <p className="eyebrow !text-clay">03 — The diagnostic experience</p>
        <div className="mt-10 grid border-l border-t border-white/15 sm:grid-cols-3">
          {steps.map(([number, title, description]) => (
            <div key={number} className="border-b border-r border-white/15 p-7 lg:p-9">
              <p className="text-xs font-bold tracking-[0.18em] text-sage">{number}</p>
              <h3 className="mt-12 font-display text-3xl tracking-[-0.03em]">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-white/60">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
