type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left"
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl";

  return (
    <div className={alignment}>
      <span className="inline-flex rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-violet-200">
        {eyebrow}
      </span>

      <h2 className="mt-5 font-(family-name:--font-space-grotesk) text-3xl font-semibold tracking-tight text-white md:text-5xl">
        {title}
      </h2>

      <p className="mt-5 text-base leading-8 text-white/65 md:text-lg">
        {description}
      </p>
    </div>
  );
}