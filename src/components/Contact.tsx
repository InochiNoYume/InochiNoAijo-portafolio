import { SectionHeading } from '@/components/SectionHeading';
import { Github, MessageCircle, MessagesSquare, ArrowUpRight, Clock3 } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

export default function Contact() {
  const { t, lang } = useLang();
  const es = lang === 'es';

  const channels = [
    {
      name: 'Discord',
      description: es ? 'Para conversar sobre bots y comunidades' : 'For conversations about bots and communities',
      icon: MessagesSquare,
      available: false,
    },
    {
      name: 'GitHub',
      description: es ? 'Repositorios y actividad pública' : 'Repositories and public activity',
      icon: Github,
      available: true,
      href: 'https://github.com/InochiNoYume',
    },
    {
      name: 'WhatsApp',
      description: es ? 'Contacto directo' : 'Direct contact',
      icon: MessageCircle,
      available: false,
    },
  ];

  return (
    <section id="contact" className="relative px-4 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading index="05" label={t.common.sectionLabels.connection} title={t.contact.title} subtitle={t.contact.subtitle} />
        <div className="glass-panel flex flex-col items-center px-6 py-12 text-center md:px-10 md:py-16">
          <span className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-arcane-300/25 bg-arcane-500/10 text-arcane-300">
            <MessageCircle className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="max-w-xl text-base leading-8 text-slate-200">
            {es
              ? 'Los canales previstos para contactar conmigo son Discord, GitHub y WhatsApp. GitHub ya está disponible; añadiré los otros datos cuando tenga los enlaces o identificadores que quiera compartir públicamente.'
              : 'The channels I use for contact are Discord, GitHub and WhatsApp. GitHub is available now; I will add the other details once I have the links or identifiers I choose to share publicly.'}
          </p>
          <span className="mono-label mt-7 rounded-full border border-arcane-300/25 bg-arcane-500/10 px-4 py-2 text-arcane-200">
            {t.contact.pendingNote}
          </span>
          <div className="mt-9 grid w-full gap-3 text-left sm:grid-cols-3">
            {channels.map(({ name, description, icon: Icon, available, href }) => {
              const content = (
                <>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-arcane-300/20 bg-arcane-400/10 text-arcane-200">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-white">{name}</span>
                    <span className="mt-1 block text-xs leading-5 text-slate-400">{description}</span>
                    <span className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-arcane-200">
                      {available ? (es ? 'Disponible' : 'Available') : (es ? 'Próximamente' : 'Coming soon')}
                      {available ? <ArrowUpRight className="h-3 w-3" /> : <Clock3 className="h-3 w-3" />}
                    </span>
                  </span>
                </>
              );
              return available && href ? (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="group flex min-h-36 items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.045] p-4 transition hover:border-arcane-300/35 hover:bg-arcane-400/[0.07]">
                  {content}
                </a>
              ) : (
                <div key={name} aria-label={`${name}: ${es ? 'próximamente' : 'coming soon'}`} className="flex min-h-36 items-start gap-3 rounded-2xl border border-white/[0.07] bg-black/10 p-4 opacity-80">
                  {content}
                </div>
              );
            })}
          </div>
          <p className="mt-7 max-w-lg text-xs leading-6 text-slate-500">
            {es
              ? 'Creo bots y comunidades por pasión y como pasatiempo, no con fines comerciales ni de monetización. Estos canales son para conectar y conversar sobre mis intereses y proyectos personales.'
              : 'I create bots and communities out of passion and as a hobby, not for commercial purposes or monetization. These channels are for connecting and talking about my interests and personal projects.'}
          </p>
        </div>
      </div>
    </section>
  );
}
