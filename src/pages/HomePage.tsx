import Hero from '@/components/Hero';
import { useLang } from '@/i18n/LangContext';

const links = [
  { href: '/about', number: '01', es: 'Sobre mí', en: 'About me', detailEs: 'Mi historia, intereses y forma de trabajar.', detailEn: 'My story, interests and approach.' },
  { href: '/stack', number: '02', es: 'Áreas de interés', en: 'Areas of interest', detailEs: 'Diseño de prendas, uniformes y espacios.', detailEn: 'Clothing, uniform and space design.' },
  { href: '/projects', number: '03', es: 'Proyectos', en: 'Projects', detailEs: 'Experimentos, procesos y trabajos en desarrollo.', detailEn: 'Experiments, process and work in progress.' },
  { href: '/journey', number: '04', es: 'Trayectoria', en: 'Journey', detailEs: 'Una bitácora de aprendizaje y próximos pasos.', detailEn: 'A log of learning and next steps.' },
];

export default function HomePage() {
  const { lang } = useLang();
  const es = lang === 'es';
  return (
    <>
      <Hero />
      <main id="main-content" className="relative z-10 px-4 pb-28">
        <section id="home-sections" className="mx-auto max-w-6xl pt-12 md:pt-20">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mono-label text-[10px] tracking-[0.24em] text-arcane-200">{es ? 'EXPLORAR INOCHI' : 'EXPLORE INOCHI'}</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">{es ? 'Un vistazo al universo' : 'A glimpse into the universe'}</h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-slate-400">{es ? 'Cada parte tiene su propio espacio. Entra para conocer el contenido con más calma.' : 'Every area has its own space. Open a page to explore it in depth.'}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {links.map((item) => (
              <a key={item.href} href={item.href} className="group relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-gradient-to-br from-white/[0.075] to-white/[0.018] p-6 transition duration-500 hover:-translate-y-1 hover:border-arcane-300/35 sm:p-8">
                <span className="absolute -right-8 -top-10 h-36 w-36 rounded-full bg-arcane-400/[0.08] blur-3xl transition group-hover:bg-arcane-300/[0.16]" />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <span className="mono-label text-[10px] tracking-[0.2em] text-slate-500">{item.number} — INOCHI</span>
                    <h3 className="mt-5 font-display text-2xl font-semibold text-white">{es ? item.es : item.en}</h3>
                    <p className="mt-3 max-w-md text-sm leading-7 text-slate-400">{es ? item.detailEs : item.detailEn}</p>
                  </div>
                  <span className="mt-1 text-2xl text-arcane-200 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true">↗</span>
                </div>
              </a>
            ))}
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {[
              {href:'/status',es:'Estado',en:'Status',subEs:'Qué está en marcha',subEn:'What is in progress'},
              {href:'/availability',es:'Disponibilidad',en:'Availability',subEs:'Disponibilidad por confirmar',subEn:'Availability to be confirmed'},
              {href:'/contact',es:'Contacto',en:'Contact',subEs:'Canales y novedades',subEn:'Channels and updates'},
            ].map((item) => <a key={item.href} href={item.href} className="rounded-2xl border border-white/[0.08] bg-[#11131a]/55 p-5 transition hover:border-arcane-300/30"><span className="block text-sm font-medium text-slate-200">{es ? item.es : item.en}</span><span className="mt-2 block text-xs text-slate-500">{es ? item.subEs : item.subEn}</span></a>)}
          </div>
        </section>
      </main>
    </>
  );
}
