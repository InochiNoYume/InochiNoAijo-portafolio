import { BookOpen, Bot, CheckCircle2, Compass, Rocket } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';
import PageFrame from '@/components/PageFrame';

export default function JourneyPage() {
  const { lang } = useLang();
  const es = lang === 'es';
  const stages = [
    {
      icon: BookOpen,
      label: es ? 'AHORA' : 'CURRENTLY',
      title: es ? 'Construir fundamentos' : 'Building foundations',
      description: es
        ? 'Profundizar en cómo funciona Discord: canales, categorías, roles, permisos, ajustes de comunidad y buenas prácticas para organizar espacios digitales.'
        : 'Understanding how Discord works: channels, categories, roles, permissions, community settings and good practices for organizing digital spaces.',
      state: es ? 'En aprendizaje' : 'Learning',
    },
    {
      icon: Bot,
      label: es ? 'EN EXPLORACIÓN' : 'EXPLORING',
      title: es ? 'Experimentar con bots' : 'Experimenting with bots',
      description: es
        ? 'Practicar con comandos, eventos e interacciones; comprender cómo se conectan las funciones de un bot con las necesidades reales de una comunidad.'
        : 'Practicing commands, events and interactions; understanding how a bot’s features connect with the real needs of a community.',
      state: es ? 'En preparación' : 'Preparing',
    },
    {
      icon: Compass,
      label: es ? 'SIGUIENTE ETAPA' : 'NEXT STAGE',
      title: es ? 'Documentar lo aprendido' : 'Documenting what I learn',
      description: es
        ? 'Registrar decisiones, explicar cómo funciona cada experimento y corregir los problemas que aparezcan antes de compartirlo.'
        : 'Recording decisions, explaining how each experiment works and fixing issues before sharing it.',
      state: es ? 'Por avanzar' : 'Upcoming',
    },
    {
      icon: Rocket,
      label: es ? 'PUBLICADO' : 'PUBLISHED',
      title: es ? 'Presentar proyectos' : 'Showcasing projects',
      description: es
        ? 'Mi portafolio personal ya está publicado y reúne información sobre mí, mis intereses en Discord y comunidades digitales, y mi proceso de aprendizaje. Seguiré incorporando otros trabajos cuando estén terminados y documentados.'
        : 'My personal portfolio is now live, bringing together information about me, my interests in Discord and digital communities, and my learning journey. I will add other work as it is completed and documented.',
      state: es ? 'Portafolio en línea' : 'Portfolio live',
    },
  ];

  return (
    <PageFrame
      index="04"
      eyebrow={es ? 'PROCESO' : 'PROCESS'}
      title={es ? 'Mi trayectoria de aprendizaje' : 'My learning journey'}
      description={es
        ? 'No es una lista de logros ni una cronología inventada: es una vista honesta de lo que estoy aprendiendo y hacia dónde quiero avanzar.'
        : 'This is not a list of achievements or an invented timeline: it is an honest view of what I am learning and where I want to go.'}
    >
      <div className="grid gap-4 md:grid-cols-2">
        {stages.map(({ icon: Icon, label, title, description, state }, index) => (
          <article key={label} className="relative overflow-hidden rounded-[1.7rem] border border-white/10 bg-gradient-to-br from-[#211d2d]/85 via-[#171620]/90 to-[#11131a]/95 p-6 sm:p-7">
            <div className="pointer-events-none absolute -right-12 -top-14 h-36 w-36 rounded-full bg-arcane-400/[0.09] blur-3xl" aria-hidden="true" />
            <div className="relative flex items-center justify-between gap-3">
              <span className="mono-label text-[10px] tracking-[0.2em] text-arcane-200">{label}</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-arcane-300/20 bg-arcane-400/10 text-arcane-200"><Icon className="h-5 w-5" /></span>
            </div>
            <h2 className="relative mt-6 font-display text-xl font-semibold text-white">{title}</h2>
            <p className="relative mt-3 text-sm leading-7 text-slate-300">{description}</p>
            <div className="relative mt-6 flex items-center gap-2 border-t border-white/[0.08] pt-4 text-xs text-slate-400">
              <CheckCircle2 className="h-4 w-4 text-arcane-200" />
              <span>{state}</span>
              <span className="ml-auto font-mono text-[10px] text-slate-500">0{index + 1}</span>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-6 rounded-2xl border-l-2 border-arcane-300/60 bg-white/[0.035] px-5 py-4 text-sm leading-7 text-slate-300">
        {es
          ? 'El contenido de esta página irá cambiando con el tiempo. Solo marcaré algo como terminado cuando pueda demostrarlo y explicar qué hice.'
          : 'This page will evolve over time. I will only mark something as complete when I can demonstrate it and explain what I did.'}
      </p>
    </PageFrame>
  );
}
