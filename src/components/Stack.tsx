import { SectionHeading } from '@/components/SectionHeading';
import { Hexagon } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

export default function Stack() {
  const { t } = useLang();

  const langs = [
    {
      name: t.stack.nodejs.name,
      desc: t.stack.nodejs.desc,
      level: t.stack.nodejs.level,
      color: 'text-emerald-400',
    },
    {
      name: t.stack.python.name,
      desc: t.stack.python.desc,
      level: t.stack.python.level,
      color: 'text-sky-400',
    },
  ];


  return (
    <section id="stack" className="relative px-4 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="02" label={t.common.sectionLabels.disciplines} title={t.stack.title} subtitle={t.stack.subtitle} />

        <div className="grid gap-5 md:grid-cols-2">
          {langs.map((lang) => (
            <div
              key={lang.name}
              className="glass-panel group p-7 transition-all duration-500 hover:-translate-y-1 hover:border-arcane-400/40"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Hexagon className={`h-8 w-8 ${lang.color}`} strokeWidth={1.5} />
                  <h3 className="font-display text-xl font-semibold text-white">{lang.name}</h3>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-wider text-slate-400">
                  {lang.level}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">{lang.desc}</p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-2xl border-l border-arcane-400/50 pl-4 text-sm leading-7 text-slate-400">{t.stack.note}</p>
      </div>
    </section>
  );
}
