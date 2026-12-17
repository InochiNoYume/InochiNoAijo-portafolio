import { SectionHeading } from '@/components/SectionHeading';
import { Construction } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

export default function Contact() {
  const { t } = useLang();

  return (
    <section id="contact" className="relative px-4 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading index="04" label={t.common.sectionLabels.connection} title={t.contact.title} subtitle={t.contact.subtitle} />

        <div className="glass-panel flex flex-col items-center px-6 py-12 text-center md:px-10 md:py-16">
          <span className="mb-5 inline-flex h-14 w-14 items-center justify-center border border-arcane-300/25 bg-arcane-500/10 text-arcane-300">
            <Construction className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="max-w-xl text-base leading-8 text-slate-300/90">{t.contact.intro}</p>
          <span className="mono-label mt-7 border border-arcane-300/25 bg-arcane-500/10 px-4 py-2 text-arcane-200">
            {t.contact.pendingNote}
          </span>
        </div>
      </div>
    </section>
  );
}
