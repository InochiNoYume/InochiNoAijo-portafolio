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
    <section id="status" className="relative px-4 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="03" label={t.common.sectionLabels.progress} title={t.status.title} subtitle={t.status.subtitle} />

        <div className="glass-panel relative overflow-hidden p-8 md:p-10">
          <div className="mb-6 flex w-fit items-center gap-2 border border-amber-400/30 bg-amber-400/10 px-3 py-1.5">
            <Construction className="h-3.5 w-3.5 text-amber-400" />
            <span className="text-[10px] font-medium uppercase tracking-wider text-amber-300">
              {t.status.badge}
            </span>
          </div>

          <p className="max-w-2xl text-slate-300/90 leading-relaxed">{t.status.intro}</p>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {concepts.map(({ icon: Icon, name, desc }) => (
              <div
                key={name}
                className="group rounded-3xl border border-white/10 bg-night-900/60 p-6 transition-all duration-500 hover:border-arcane-400/40 hover:bg-arcane-500/10"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-arcane-500/15">
                    <Icon className="h-5 w-5 text-arcane-300" />
                  </div>
                  <h3 className="font-semibold text-white">{name}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 space-y-4">
            {steps.map(({ label, text, active }) => (
              <div
                key={label}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-night-900/60 p-5"
              >
                {active ? (
                  <CircleDot className="mt-0.5 h-5 w-5 shrink-0 text-arcane-400" aria-hidden="true" />
                ) : (
                  <ArrowRight className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
                )}
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-arcane-300">
                    {label}
                  </span>
                  <p className="mt-1 text-sm text-slate-300">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
