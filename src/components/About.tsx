import { SectionHeading } from '@/components/SectionHeading';
import { Code2, Cpu, Users, Eye } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

export default function About() {
  const { t } = useLang();

  const highlights = [
    { icon: Code2, label: t.about.highlights.learning },
    { icon: Cpu, label: t.about.highlights.focus },
    { icon: Users, label: t.about.highlights.community },
    { icon: Eye, label: t.about.highlights.honest },
  ];

  return (
    <section id="about" className="relative px-4 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading index="01" label={t.common.sectionLabels.identity} title={t.about.title} subtitle={t.about.subtitle} />

        <div className="glass-panel p-8 md:p-10">
          <div className="space-y-5 text-slate-300/90 leading-relaxed">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <p className="text-slate-400 italic border-l-2 border-arcane-500/50 pl-4">
              {t.about.p3}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {highlights.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-night-900/50 px-4 py-3.5 transition-all duration-300 hover:border-arcane-400/40 hover:bg-arcane-500/10"
              >
                <Icon className="h-5 w-5 shrink-0 text-arcane-400 transition-transform duration-300 group-hover:scale-110" />
                <span className="text-sm text-slate-300">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
