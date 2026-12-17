import { SectionHeading } from '@/components/SectionHeading';
import { Construction, Bot, Sparkles, FolderTree, Puzzle, CircleDot, ArrowRight } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

export default function Status() {
  const { t } = useLang();

  const concepts = [
    { icon: Bot, ...t.status.concepts.c1 },
    { icon: Sparkles, ...t.status.concepts.c2 },
    { icon: FolderTree, ...t.status.concepts.c3 },
    { icon: Puzzle, ...t.status.concepts.c4 },
  ];

  const steps = [
    { label: t.status.currentLabel, text: t.status.current, active: true },
    { label: t.status.nextLabel, text: t.status.next, active: false },
  ];

  return (
    <section id="status" className="relative px-4 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="03" label={t.common.sectionLabels.progress} title={t.status.title} subtitle={t.status.subtitle} />

        <div className="status-panel glass-panel relative p-5 sm:p-7 md:p-10">
          <div className="flex flex-col gap-5 border-b border-white/10 pb-7 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-base leading-8 text-slate-200/90 md:text-lg">{t.status.intro}</p>
            </div>
            <span className="inline-flex w-fit shrink-0 items-center gap-2 border border-amber-300/25 bg-amber-300/[0.07] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-200">
              <Construction className="h-3.5 w-3.5" aria-hidden="true" />
              {t.status.badge}
            </span>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {concepts.map(({ icon: Icon, name, desc }, index) => (
              <article
                key={name}
                className="status-concept group relative min-w-0 border border-white/[0.09] bg-[#11131a]/65 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-arcane-300/30 hover:bg-arcane-500/[0.06] sm:p-6"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-slate-500">
                    0{index + 1} / 04
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center border border-arcane-300/20 bg-arcane-400/[0.09] text-arcane-200 transition-colors group-hover:border-arcane-300/40 group-hover:bg-arcane-400/[0.15]">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="max-w-[24rem] text-lg font-semibold leading-snug text-white">{name}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{desc}</p>
                <span className="pointer-events-none absolute bottom-0 left-5 h-px w-10 bg-gradient-to-r from-arcane-300/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </article>
            ))}
          </div>

          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {steps.map(({ label, text, active }) => (
              <div
                key={label}
                className="flex min-w-0 items-start gap-4 border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6"
              >
                <span className={active
                  ? 'mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-arcane-300/25 bg-arcane-400/10 text-arcane-200'
                  : 'mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-white/10 bg-white/[0.04] text-slate-400'}>
                  {active
                    ? <CircleDot className="h-4 w-4" aria-hidden="true" />
                    : <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                </span>
                <div className="min-w-0">
                  <span className="mono-label text-[10px] text-arcane-200">{label}</span>
                  <p className="mt-2 text-sm leading-7 text-slate-300">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
