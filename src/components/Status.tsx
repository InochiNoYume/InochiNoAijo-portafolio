import { ArrowRight, Bot, CircleDot, MessagesSquare, ShieldCheck, Workflow } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

export default function Status() {
  const { lang } = useLang();
  const es = lang === 'es';
  const items = [
    {
      icon: Bot,
      title: es ? 'Ideas para bots' : 'Bot ideas',
      desc: es
        ? 'Explorar comandos y funciones que puedan ser útiles para la moderación, la información y la organización de servidores.'
        : 'Exploring commands and features that could support moderation, information and server organization.',
    },
    {
      icon: MessagesSquare,
      title: es ? 'Organización de comunidades' : 'Community organization',
      desc: es
        ? 'Investigar estructuras de canales, categorías, roles y permisos que hagan más clara la experiencia de los miembros.'
        : 'Researching channel structures, categories, roles and permissions that make the member experience clearer.',
    },
    {
      icon: ShieldCheck,
      title: es ? 'Herramientas de moderación' : 'Moderation tools',
      desc: es
        ? 'Estudiar opciones de filtros, registros y avisos para ayudar a mantener espacios respetuosos.'
        : 'Studying filters, logs and notices that can help maintain respectful spaces.',
    },
    {
      icon: Workflow,
      title: es ? 'Automatizaciones' : 'Automations',
      desc: es
        ? 'Probar ideas para bienvenidas, asignación de roles y tareas repetitivas que puedan simplificarse.'
        : 'Exploring welcome flows, role assignment and repetitive tasks that could be simplified.',
    },
  ];

  return (
    <section className="relative px-4 py-10 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 max-w-3xl">
          <p className="mono-label text-[10px] tracking-[0.24em] text-arcane-200">
            {es ? '05 / EN PROCESO' : '05 / IN PROGRESS'}
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
            {es ? 'En qué estoy trabajando' : 'What I am working on'}
          </h2>
          <p className="mt-4 text-base leading-8 text-slate-300/85">
            {es
              ? 'Estoy centrando mi aprendizaje en Discord, el desarrollo de bots y la organización de comunidades. Estas tarjetas describen temas que estoy explorando, no proyectos terminados ni servicios profesionales.'
              : 'I am focusing my learning on Discord, bot development and community organization. These cards describe topics I am exploring, not finished projects or professional services.'}
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2">
          {items.map(({ icon: Icon, title, desc }, i) => (
            <article
              key={title}
              className="rounded-[1.5rem] border border-white/10 bg-[#15141d]/80 p-6 sm:p-7"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="mono-label text-[10px] tracking-[0.2em] text-slate-500">
                  0{i + 1} / 04
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-arcane-300/20 bg-arcane-400/10 text-arcane-200">
                  <Icon className="h-5 w-5" />
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{desc}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-arcane-300/20 bg-arcane-400/[0.06] p-5">
          <CircleDot className="mt-1 h-4 w-4 shrink-0 text-arcane-200" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-white">
              {es ? 'Portafolio publicado' : 'Portfolio published'}
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-300">
              {es
                ? 'Mi portafolio personal ya está publicado y puedes encontrarlo en la sección Proyectos. Las tarjetas de esta página muestran temas de Discord que sigo aprendiendo; añadiré otros proyectos cuando estén terminados y documentados.'
                : 'My personal portfolio is already live and available in the Projects section. The cards on this page describe Discord topics I am still learning about; I will add other projects when they are complete and documented.'}
            </p>
          </div>
          <a
            href="/projects"
            aria-label={es ? 'Ver proyectos' : 'View projects'}
            className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-arcane-200"
          >
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
