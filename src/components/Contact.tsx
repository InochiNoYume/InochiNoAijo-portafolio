import { SectionHeading } from '@/components/SectionHeading';
import { Github, MessageCircle, Phone, ExternalLink, Info } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

const CHANNELS: { key: 'github' | 'discord' | 'whatsapp'; icon: typeof Github; href: string }[] = [
  { key: 'github', icon: Github, href: '' },
  { key: 'discord', icon: MessageCircle, href: '' },
  { key: 'whatsapp', icon: Phone, href: '' },
];

export default function Contact() {
  const { t } = useLang();

  return (
    <section id="contact" className="relative px-4 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading title={t.contact.title} subtitle={t.contact.subtitle} />

        <div className="glass-panel p-8 md:p-10">
          <p className="text-center text-slate-300/90 leading-relaxed max-w-xl mx-auto">
            {t.contact.intro}
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {CHANNELS.map(({ key, icon: Icon, href }) => {
              const info = t.contact[key];
              const hasLink = href !== '';
              const content = (
                <>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-arcane-500/15 transition-all duration-300 group-hover:bg-arcane-500/25 group-hover:scale-110">
                    <Icon className="h-6 w-6 text-arcane-300" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {info.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{info.desc}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-arcane-300">
                    {info.value}
                    {hasLink && <ExternalLink className="h-3 w-3" />}
                  </span>
                </>
              );

              return hasLink ? (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-3xl border border-white/10 bg-night-900/60 p-6 text-center transition-all duration-500 hover:-translate-y-1 hover:border-arcane-400/40 hover:bg-arcane-500/10"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={key}
                  className="group cursor-default rounded-3xl border border-white/10 bg-night-900/60 p-6 text-center opacity-80 transition-all duration-500 hover:border-arcane-400/40"
                >
                  {content}
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-500">
            <Info className="h-3.5 w-3.5" />
            <span>{t.contact.pendingNote}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
