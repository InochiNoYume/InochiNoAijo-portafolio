type SectionHeadingProps = {
  title: string;
  subtitle: string;
  index?: string;
  label?: string;
};

export function SectionHeading({
  title,
  subtitle,
  index = '01',
  label = 'FIELD NOTES',
}: SectionHeadingProps) {
  return (
    <header className="section-heading mb-12 max-w-3xl">
      <div className="mb-5 flex items-center gap-3">
        <span className="font-mono text-[11px] tracking-[0.18em] text-arcane-300">{index}</span>
        <span className="h-px w-10 bg-arcane-400/70" />
        <span className="mono-label text-[10px]">{label}</span>
      </div>
      <h2 className="max-w-2xl font-display text-4xl font-semibold leading-[1.05] text-silver sm:text-5xl md:text-6xl">
        {title}
      </h2>
      <p className="mt-5 max-w-xl border-l border-arcane-400/50 pl-4 text-sm leading-7 text-steel md:text-base">
        {subtitle}
      </p>
    </header>
  );
}
