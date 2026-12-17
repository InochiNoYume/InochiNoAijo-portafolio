import Hero from '@/components/Hero';
import { useLang } from '@/i18n/LangContext';

export default function HomePage() {
  const { lang } = useLang();
  const es = lang === 'es';
  const links = [
    { href: '/about', number: '01', title: es ? 'Sobre mí' : 'About me', detail: es ? 'Mi interés por Discord, la tecnología y las comunidades digitales.' : 'My interest in Discord, technology and digital communities.' },
    { href: '/stack', number: '02', title: es ? 'Áreas de interés' : 'Areas of interest', detail: es ? 'Bots, automatización, servidores y herramientas para comunidades.' : 'Bots, automation, servers and community tools.' },
    { href: '/projects', number: '03', title: es ? 'Proyectos' : 'Projects', detail: es ? 'Trabajos personales que publicaré cuando estén listos.' : 'Personal work I will publish when it is ready.' },
    { href: '/journey', number: '04', title: es ? 'Trayectoria' : 'Journey', detail: es ? 'Mi proceso de aprendizaje y los próximos pasos.' : 'My learning process and next steps.' },
  ];
  return <>
    <Hero />
    <main id="main-content" className="relative z-10 px-4 pb-28">
      <section id="home-sections" className="mx-auto max-w-6xl pt-12 md:pt-20">
        <div className="mb-9 max-w-3xl"><p className="mono-label text-[10px] tracking-[0.24em] text-arcane-200">{es ? 'EXPLORAR INOCHI' : 'EXPLORE INOCHI'}</p><h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">{es ? 'Un espacio sobre Discord y creación digital' : 'A space about Discord and digital creation'}</h2><p className="mt-4 text-sm leading-7 text-slate-300/80">{es ? 'Aquí puedes conocer quién soy, qué temas me interesan y cómo voy avanzando. La idea es documentar el proceso con claridad, sin presentar como terminados proyectos que todavía están en desarrollo.' : 'Here you can learn who I am, what topics interest me and how I am progressing. The goal is to document the process clearly without presenting unfinished work as completed projects.'}</p></div>
        <div className="grid gap-4 md:grid-cols-2">{links.map(item=><a key={item.href} href={item.href} className="group relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-gradient-to-br from-white/[0.075] to-white/[0.018] p-6 transition duration-500 hover:-translate-y-1 hover:border-arcane-300/35 sm:p-8"><span className="absolute -right-8 -top-10 h-36 w-36 rounded-full bg-arcane-400/[0.08] blur-3xl transition group-hover:bg-arcane-300/[0.16]"/><div className="relative flex items-start justify-between gap-4"><div><span className="mono-label text-[10px] tracking-[0.2em] text-slate-500">{item.number} — INOCHI</span><h3 className="mt-5 font-display text-2xl font-semibold text-white">{item.title}</h3><p className="mt-3 max-w-md text-sm leading-7 text-slate-400">{item.detail}</p></div><span className="mt-1 text-2xl text-arcane-200 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true">↗</span></div></a>)}</div>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">{[
          {href:'/status',title:es?'Estado':'Status',detail:es?'Qué estoy aprendiendo':'What I am learning'},
          {href:'/availability',title:es?'Disponibilidad':'Availability',detail:es?'Información por confirmar':'Details to be confirmed'},
          {href:'/contact',title:es?'Contacto':'Contact',detail:es?'Canales y novedades':'Channels and updates'},
        ].map(item=><a key={item.href} href={item.href} className="rounded-[1.4rem] border border-white/[0.08] bg-[#11131a]/55 p-5 transition hover:border-arcane-300/30"><span className="block text-sm font-medium text-slate-200">{item.title}</span><span className="mt-2 block text-xs text-slate-400">{item.detail}</span></a>)}</div>
      </section>
    </main>
  </>;
}
