interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl";
  const titleColor = theme === "dark" ? "text-white" : "text-navy-950";
  const descriptionColor = theme === "dark" ? "text-slate-100" : "text-slate-600";
  const eyebrowColor = theme === "dark" ? "text-gold-300" : "text-navy-800";

  return (
    <div className={alignment}>
      {eyebrow ? (
        <p
          className={`mb-2 text-xs font-semibold uppercase tracking-[0.14em] ${eyebrowColor}`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`font-serif text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${titleColor}`}
      >
        {title}
      </h2>
      <div
        className={`mt-4 h-0.5 w-12 bg-gold-500 ${align === "center" ? "mx-auto" : ""}`}
        aria-hidden="true"
      />
      {description ? (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${descriptionColor}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
