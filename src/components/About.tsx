import { SectionHeading } from '@/components/SectionHeading';
import { useLang } from '@/i18n/LangContext';

export default function About() {
  const { t } = useLang();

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

        </div>
      </div>
    </section>
  );
}
