import { SectionHeading } from '@/components/SectionHeading';
import { Github, MessageCircle, Phone, ExternalLink, Info } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';
import { CONTACT_LINKS } from '@/i18n/translations';

const CHANNELS: { key: 'github' | 'discord' | 'whatsapp'; icon: typeof Github; href: string }[] = [
  { key: 'github', icon: Github, href: CONTACT_LINKS.github },
  { key: 'discord', icon: MessageCircle, href: CONTACT_LINKS.discord },
  { key: 'whatsapp', icon: Phone, href: CONTACT_LINKS.whatsapp },
];

export default function Contact() {
  const { t } = useLang();

  return (
    <section id="contact" className="relative px-4 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading index="04" label="CONNECTION" title={t.contact.title} subtitle={t.contact.subtitle} />

        <div className="glass-panel p-6 md:p-10">
          <p className="mx-auto max-w-xl text-center leading-relaxed text-slate-300/90">
            {t.contact.intro}
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {CHANNELS.map(({ key, icon: Icon, href }) => {
              const info = t.contact[key];
              const hasLink = Boolean(href);
              const content = (
                <>
                  <div className="mx-auto flex h-11 w-11 items-center justify-center border border-arcane-300/20 bg-arcane-500/10 transition-colors group-hover:bg-arcane-500/20">
                    <Icon className="h-5 w-5 text-arcane-300" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">{info.name}</h3>
                  <p className="mt-2 min-h-[2.5rem] text-xs leading-relaxed text-slate-400">{info.desc}</p>
                  <span className="mt-4 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-arcane-300">
                    {hasLink ? info.value : info.value}
                    {hasLink && <ExternalLink className="h-3 w-3" />}
                  </span>
                </>
              );

              return hasLink ? (
                <a key={key} href={href} target="_blank" rel="noopener noreferrer" className="group border border-white/10 bg-night-900/60 p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-arcane-400/40 hover:bg-arcane-500/10">
                  {content}
                </a>
              ) : (
                <div key={key} aria-disabled="true" className="group border border-dashed border-white/10 bg-night-900/30 p-5 text-center opacity-70">
                  {content}
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-slate-500">
            <Info className="h-3.5 w-3.5 shrink-0" />
            <span>{t.contact.pendingNote}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
