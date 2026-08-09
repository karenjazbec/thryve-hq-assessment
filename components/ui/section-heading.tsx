type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  invert?: boolean;
};

export function SectionHeading({ eyebrow, title, description, align = "left", invert = false }: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className={`eyebrow ${invert ? "!text-white/50" : ""}`}>{eyebrow}</p>
      <h2 className={`mt-5 font-display text-4xl leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-6xl ${invert ? "text-paper" : "text-brown-deep"}`}>{title}</h2>
      {description && <p className={`mt-6 max-w-2xl text-base leading-8 sm:text-lg ${invert ? "text-white/65" : "text-ink/65"}`}>{description}</p>}
    </div>
  );
}
