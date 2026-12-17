import { ArrowUpRight, ExternalLink, Github, Globe2 } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';
import PageFrame from '@/components/PageFrame';

export default function ProjectsPage() {
  const { lang } = useLang();
  const es = lang === 'es';

  return (
    <PageFrame
      index="03"
      eyebrow={es ? 'TRABAJO Y EXPERIMENTOS' : 'WORK & EXPERIMENTS'}
      title={es ? 'Proyectos' : 'Projects'}
      description={es
        ? 'Proyectos personales y experimentos que puedo mostrar, junto con su estado real de desarrollo.'
        : 'Personal projects and experiments I can share, with their actual development status.'}
    >
      <section aria-labelledby="portfolio-project" className="relative isolate overflow-hidden rounded-[2rem] border border-arcane-300/20 bg-gradient-to-br from-[#252130]/90 via-[#191722]/95 to-[#11131a]/95 p-6 sm:p-8">
        <div
          className="pointer-events-none absolute -right-20 -top-24 -z-10 h-64 w-64 rounded-full bg-arcane-400/[0.12] blur-3xl"
          aria-hidden="true"
        />
        <div className="relative">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mono-label rounded-full border border-emerald-300/20 bg-emerald-300/[0.08] px-3 py-1.5 text-[10px] tracking-[0.16em] text-emerald-200">
              {es ? 'PUBLICADO' : 'DEPLOYED'}
            </span>
            <span className="mono-label rounded-full border border-white/10 bg-white/[0.045] px-3 py-1.5 text-[10px] tracking-[0.16em] text-slate-300">
              REACT · TYPESCRIPT · VITE
            </span>
          </div>

          <h2 id="portfolio-project" className="mt-6 font-display text-3xl font-semibold text-white sm:text-4xl">
            INOCHI — Personal Portfolio
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
            {es
              ? 'Mi portafolio personal, desarrollado para presentar quién soy, mis intereses en Discord y las comunidades digitales, y mi proceso de aprendizaje. Incluye una interfaz bilingüe, diseño adaptable y una experiencia visual propia. El sitio se publica mediante Cloudflare Pages.'
              : 'My personal portfolio, built to introduce who I am, my interests in Discord and digital communities, and my learning journey. It features a bilingual interface, responsive design and a distinctive visual experience. The site is deployed through Cloudflare Pages.'}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Cloudflare Pages', 'GitHub Actions'].map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-[11px] text-slate-300">
                {item}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="https://inochinoaijo-portafolio.pages.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-arcane-300/30 bg-arcane-300/10 px-5 py-3 text-sm font-medium text-arcane-100 transition hover:border-arcane-200/50 hover:bg-arcane-300/15"
            >
              <Globe2 className="h-4 w-4" />
              {es ? 'Visitar sitio web' : 'Visit website'}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/InochiNoYume/InochiNoAijo-portafolio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.045] px-5 py-3 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/[0.08]"
            >
              <Github className="h-4 w-4" />
              {es ? 'Ver repositorio' : 'View repository'}
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
          <p className="mt-5 text-xs leading-6 text-slate-500">
            {es
              ? 'Proyecto personal en evolución. La descripción refleja las tecnologías y funciones implementadas; no representa experiencia profesional ni servicios comerciales.'
              : 'An evolving personal project. This description reflects implemented technologies and features; it does not represent professional experience or commercial services.'}
          </p>
        </div>
      </section>

      <p className="mt-6 text-center text-xs leading-6 text-slate-500">
        {es
          ? 'Añadiré otros proyectos cuando estén terminados, documentados y listos para mostrarse.'
          : 'I will add other projects when they are complete, documented and ready to be shared.'}
      </p>
    </PageFrame>
  );
}
