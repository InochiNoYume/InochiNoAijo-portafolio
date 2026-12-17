import { SectionHeading } from '@/components/SectionHeading';
import { Github, MessageCircle, MessagesSquare, ArrowUpRight, Clock3, Phone } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

export default function Contact() {
  const { t, lang } = useLang();
  const es = lang === 'es';

  const channels = [
    {
      name: 'WhatsApp',
      description: es ? 'Contacto público para mensajes directos' : 'Public contact for direct messages',
      icon: Phone,
      available: true,
      href: 'https://wa.me/56935171879',
    },
    {
      name: 'Discord',
      description: es ? 'Mi perfil personal para conversar sobre Discord y comunidades' : 'My personal profile for conversations about Discord and communities',
      icon: MessagesSquare,
      available: true,
      href: 'https://discord.com/users/1371853450928848927',
    },
    {
      name: 'GitHub',
      description: es ? 'Repositorios y actividad pública' : 'Repositories and public activity',
      icon: Github,
      available: true,
      href: 'https://github.com/InochiNoYume',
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
              ? 'Puedes contactarme por WhatsApp o Discord, y revisar mis repositorios y actividad pública en GitHub.'
              : 'You can contact me through WhatsApp or Discord, and explore my repositories and public activity on GitHub.'}
          </p>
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
              ? 'Exploro los bots y las comunidades de Discord como un pasatiempo personal. Estos canales son para conectar y conversar sobre mis intereses y mi proceso de aprendizaje.'
              : 'I explore Discord bots and communities as a personal hobby. These channels are for connecting and talking about my interests and learning process.'}
          </p>
        </div>
      </div>
    </section>
  );
}
