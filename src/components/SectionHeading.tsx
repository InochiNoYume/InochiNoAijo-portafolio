export function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-10 max-w-2xl text-center md:text-left">
      <div className="mb-4 flex items-center justify-center gap-3 md:justify-start">
        <span className="h-px w-8 bg-arcane-400" />
        <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-arcane-300">01 / signal</span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
        {title}
      </h2>
      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-arcane-500 to-arcane-300 md:mx-0" />
      <p className="mt-4 text-sm leading-relaxed text-slate-400 md:text-base">{subtitle}</p>
    </div>
  );
}
