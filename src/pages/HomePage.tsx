import { ArrowUpRight, BookOpen, Bot, Clock3, Compass, Github, MessagesSquare, Sparkles } from 'lucide-react';
import Hero from '@/components/Hero';
import { useLang } from '@/i18n/LangContext';

export default function HomePage() {
  const { lang } = useLang();
  const es = lang === 'es';
  const links = [
    { href: '/about', number: '01', title: es ? 'Sobre mí' : 'About me', detail: es ? 'Mi historia, motivaciones e interés por Discord y las comunidades digitales.' : 'My story, motivations and interest in Discord and digital communities.', icon: BookOpen },
    { href: '/stack', number: '02', title: es ? 'Áreas de interés' : 'Areas of interest', detail: es ? 'Bots, configuración de servidores, moderación y experiencia de comunidad.' : 'Bots, server configuration, moderation and community experience.', icon: Bot },
    { href: '/projects', number: '03', title: es ? 'Proyectos' : 'Projects', detail: es ? 'Un espacio reservado para trabajos personales cuando estén listos.' : 'A space reserved for personal work once it is ready.', icon: Compass },
    { href: '/journey', number: '04', title: es ? 'Trayectoria' : 'Journey', detail: es ? 'Lo que estoy aprendiendo ahora y los pasos que quiero dar.' : 'What I am learning now and the steps I want to take.', icon: MessagesSquare },
  ];

  return (
    <>
      <Hero />
      <main id="main-content" className="relative z-10 px-4 pb-28">
        <section id="home-sections" className="mx-auto max-w-6xl pt-12 md:pt-20">
          <header className="mb-9 max-w-3xl">
            <p className="mono-label text-[10px] tracking-[0.24em] text-arcane-200">{es ? 'EXPLORAR INOCHI' : 'EXPLORE INOCHI'}</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">{es ? 'Discord, comunidades y creación digital' : 'Discord, communities and digital creation'}</h2>
            <p className="mt-4 text-sm leading-7 text-slate-200">
              {es
                ? 'Este portafolio reúne mis intereses y mi proceso de aprendizaje. Aquí puedes conocerme, explorar los temas que estoy estudiando y seguir mis avances. Los proyectos aparecerán cuando tenga trabajos funcionales y documentados; no encontrarás ejemplos inventados ni cifras para aparentar experiencia.'
                : 'This portfolio brings together my interests and learning process. You can get to know me, explore the topics I am studying and follow my progress. Projects will appear when I have functional, documented work; you will not find invented examples or numbers meant to imply experience.'}
            </p>
          </header>
          <section aria-labelledby="homura-inspiration" className="relative mb-8 overflow-hidden rounded-[1.8rem] border border-arcane-300/20 bg-gradient-to-br from-[#282137]/90 via-[#191722]/90 to-[#11131a]/95 p-6 sm:p-8">
            <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-arcane-400/[0.12] blur-3xl" aria-hidden="true" />
            <div className="relative grid gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
              <div>
                <p className="mono-label flex items-center gap-2 text-[10px] tracking-[0.22em] text-arcane-200">
                  <Sparkles className="h-3.5 w-3.5" /> {es ? 'INSPIRACIÓN PERSONAL' : 'PERSONAL INSPIRATION'}
                </p>
                <h2 id="homura-inspiration" className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">Homura Akemi</h2>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {es
                    ? 'Un personaje que destaca por su determinación silenciosa, su lealtad y su relación con el tiempo. Su historia me inspira por la fuerza de seguir adelante incluso cuando el camino parece difícil.'
                    : 'A character defined by quiet determination, loyalty and her connection with time. Her story inspires me through the resolve to keep moving forward even when the path seems difficult.'}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {(es ? ['Determinación', 'Lealtad', 'Tiempo', 'Perseverancia'] : ['Determination', 'Loyalty', 'Time', 'Perseverance']).map(item => (
                    <span key={item} className="rounded-full border border-white/10 bg-white/[0.045] px-3 py-1.5 text-[11px] text-slate-300">{item}</span>
                  ))}
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <blockquote className="rounded-2xl border border-white/10 bg-black/20 p-5">
                  <Clock3 className="mb-4 h-4 w-4 text-arcane-200" />
                  <p className="font-display text-lg leading-7 text-white">“{es ? 'El tiempo puede cambiarlo todo, menos aquello por lo que decides seguir.' : 'Time can change everything except what you choose to keep moving for.'}”</p>
                </blockquote>
                <blockquote className="rounded-2xl border border-white/10 bg-black/20 p-5">
                  <Sparkles className="mb-4 h-4 w-4 text-arcane-200" />
                  <p className="font-display text-lg leading-7 text-white">“{es ? 'La fuerza también existe en las decisiones que nadie llega a ver.' : 'Strength also lives in the choices no one else gets to see.'}”</p>
                </blockquote>
                <p className="text-[11px] leading-5 text-slate-500 sm:col-span-2">
                  {es
                    ? 'Frases originales inspiradas en los temas del personaje; no son diálogos ni citas oficiales de la obra.'
                    : 'Original lines inspired by the character’s themes; these are not official dialogue or quotations from the series.'}
                </p>
              </div>
            </div>
          </section>
          <div className="grid gap-4 md:grid-cols-2">
            {links.map(({ href, number, title, detail, icon: Icon }) => (
              <a key={href} href={href} className="group relative overflow-hidden rounded-[1.7rem] border border-white/10 bg-gradient-to-br from-[#211d2d]/85 via-[#171620]/85 to-[#11131a]/90 p-6 transition duration-500 hover:-translate-y-1 hover:border-arcane-300/35 sm:p-8">
                <span className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full bg-arcane-400/[0.08] blur-3xl transition group-hover:bg-arcane-300/[0.15]" />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <span className="mono-label text-[10px] tracking-[0.2em] text-slate-400">{number} — INOCHI</span>
                    <h3 className="mt-5 font-display text-2xl font-semibold text-white">{title}</h3>
                    <p className="mt-3 max-w-md text-sm leading-7 text-slate-300">{detail}</p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-arcane-300/20 bg-arcane-400/10 text-arcane-200">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <span className="relative mt-6 inline-flex items-center gap-2 text-xs font-medium text-arcane-200">
                  {es ? 'Explorar sección' : 'Explore section'} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {[
              { href: '/status', title: es ? 'Estado actual' : 'Current status', detail: es ? 'Temas que estoy explorando' : 'Topics I am exploring' },
              { href: '/availability', title: es ? 'Disponibilidad' : 'Availability', detail: es ? 'Lun–Vie 10:00–19:00 · Sáb–Dom 12:00–18:00 (Chile)' : 'Mon–Fri 10 AM–7 PM · Sat–Sun 12–6 PM (Chile)' },
              { href: '/contact', title: es ? 'Contacto' : 'Contact', detail: es ? 'WhatsApp, Discord y GitHub' : 'WhatsApp, Discord and GitHub' },
            ].map(item => (
              <a key={item.href} href={item.href} className="rounded-[1.45rem] border border-white/[0.09] bg-[#11131a]/75 p-5 transition hover:border-arcane-300/30 hover:bg-[#191722]/90">
                <span className="block text-sm font-medium text-white">{item.title}</span>
                <span className="mt-2 block text-xs leading-6 text-slate-300">{item.detail}</span>
              </a>
            ))}
          </div>
          <div className="mt-7 flex flex-col gap-3 rounded-[1.5rem] border border-white/[0.09] bg-white/[0.035] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div>
              <p className="mono-label text-[10px] tracking-[0.2em] text-arcane-200">{es ? 'SEGUIR EL PROCESO' : 'FOLLOW THE PROCESS'}</p>
              <p className="mt-2 text-sm leading-6 text-slate-200">{es ? 'Los avances y proyectos se publicarán aquí cuando estén preparados para compartirse.' : 'Progress and projects will be published here when they are ready to be shared.'}</p>
            </div>
            <a href="https://github.com/InochiNoYume" target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:border-arcane-300/40 hover:text-arcane-200">
              <Github className="h-4 w-4" /> GitHub <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
