import { SectionHeading } from '@/components/SectionHeading';
import { Hexagon, Terminal, ShieldCheck, LayoutGrid, UserPlus } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

export default function Stack() {
  const { t } = useLang();

  const langs = [
    {
      name: t.stack.nodejs.name,
      desc: t.stack.nodejs.desc,
      level: t.stack.nodejs.level,
      color: 'text-emerald-400',
      bar: 'bg-emerald-400',
      pct: 70,
    },
    {
      name: t.stack.python.name,
      desc: t.stack.python.desc,
      level: t.stack.python.level,
      color: 'text-sky-400',
      bar: 'bg-sky-400',
      pct: 35,
    },
  ];

  const areas = [
    { icon: Terminal, ...t.stack.areas.commands },
    { icon: ShieldCheck, ...t.stack.areas.moderation },
    { icon: LayoutGrid, ...t.stack.areas.structure },
    { icon: UserPlus, ...t.stack.areas.welcome },
  ];

  return (
    <section id="stack" className="relative px-4 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="02" label="DISCIPLINES" title={t.stack.title} subtitle={t.stack.subtitle} />

        <div className="grid gap-5 md:grid-cols-2">
          {langs.map((lang) => (
            <div
              key={lang.name}
              className="glass-panel group p-7 transition-all duration-500 hover:-translate-y-1 hover:border-arcane-400/40"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Hexagon className={`h-8 w-8 ${lang.color}`} strokeWidth={1.5} />
                  <h3 className="font-display text-xl font-semibold text-white">{lang.name}</h3>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-wider text-slate-400">
                  {lang.level}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">{lang.desc}</p>
              <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className={`h-full rounded-full ${lang.bar} opacity-70 transition-all duration-1000 group-hover:opacity-100`}
                  style={{ width: `${lang.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <h3 className="mt-14 mb-6 text-center font-display text-xl font-semibold text-white">
          {t.stack.areas.title}
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {areas.map(({ icon: Icon, name, desc }) => (
            <div
              key={name}
              className="group rounded-3xl border border-white/10 bg-night-800/40 p-6 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-arcane-400/40 hover:bg-arcane-500/10"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-arcane-500/15 transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-5 w-5 text-arcane-300" />
              </div>
              <h4 className="mt-4 font-semibold text-white">{name}</h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
