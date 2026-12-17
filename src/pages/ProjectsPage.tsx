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
        ? 'Esta sección está en preparación. Aquí compartiré mis proyectos cuando estén listos para mostrarse.'
        : 'This section is being prepared. I’ll share my projects here when they are ready to be presented.'}
    >
      <section
        className="relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#252130]/85 via-[#191722]/90 to-[#11131a]/95 px-6 py-12 text-center sm:px-10 sm:py-16"
        aria-labelledby="projects-coming-soon"
      >
        <div
          className="pointer-events-none absolute -right-20 -top-24 -z-10 h-64 w-64 rounded-full bg-arcane-400/[0.12] blur-3xl"
          aria-hidden="true"
        />
        <div className="mx-auto flex max-w-xl flex-col items-center">
          <span className="mono-label rounded-full border border-arcane-300/25 bg-arcane-300/[0.08] px-4 py-2 text-[10px] tracking-[0.18em] text-arcane-200">
            {es ? 'ESTADO · EN PROCESO' : 'STATUS · IN PROGRESS'}
          </span>
          <h2 id="projects-coming-soon" className="mt-7 font-display text-3xl font-semibold text-white sm:text-4xl">
            {es ? 'Próximamente' : 'Coming soon'}
          </h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-slate-400 sm:text-base">
            {es
              ? 'Estoy trabajando en nuevos proyectos. Esta página se actualizará cuando tenga trabajos que pueda presentar.'
              : 'I’m working on new projects. This page will be updated when I have work ready to showcase.'}
          </p>
          <span className="mt-8 h-px w-16 bg-gradient-to-r from-transparent via-arcane-300/70 to-transparent" aria-hidden="true" />
          <p className="mt-5 text-[10px] uppercase tracking-[0.2em] text-slate-500">
            {es ? 'Actualización pendiente' : 'Updates pending'}
          </p>
        </div>
      </section>
    </PageFrame>
  );
}
