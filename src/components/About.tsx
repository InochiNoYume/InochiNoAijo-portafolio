import { Compass, Palette, Shirt, Sparkles, Target, Workflow } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

export default function About() {
  const { lang } = useLang();
  const es = lang === 'es';
  const cards = [
    { icon: Shirt, title: es ? 'Diseño de ropa y uniformes' : 'Clothing & uniform design', text: es ? 'Me interesa cómo una prenda puede combinar identidad, funcionalidad y una intención visual clara.' : 'I am interested in how a garment can combine identity, functionality and a clear visual purpose.' },
    { icon: Palette, title: es ? 'Decoración y composición visual' : 'Decoration & visual composition', text: es ? 'Disfruto explorar colores, formas, materiales y detalles para construir ambientes e ideas con personalidad.' : 'I enjoy exploring colours, shapes, materials and details to create spaces and ideas with character.' },
    { icon: Compass, title: es ? 'Espacios e interiores' : 'Spaces & interiors', text: es ? 'Me llama la atención cómo la distribución, los objetos y los materiales pueden transformar un ambiente.' : 'I am interested in how layout, objects and materials can transform a space.' },
  ];
  const values = [
    { icon: Sparkles, title: es ? 'Curiosidad creativa' : 'Creative curiosity', text: es ? 'Observar referencias, descubrir estilos y transformar ideas en propuestas propias.' : 'Studying references, discovering styles and turning ideas into my own concepts.' },
    { icon: Workflow, title: es ? 'Aprender haciendo' : 'Learning by doing', text: es ? 'Estoy construyendo mi experiencia paso a paso y quiero mostrar ese proceso con honestidad.' : 'I am building my experience step by step and want to show that process honestly.' },
    { icon: Target, title: es ? 'Iniciativa y aporte' : 'Initiative & contribution', text: es ? 'Quiero seguir desarrollándome, aportar ideas y colaborar con responsabilidad.' : 'I want to keep developing, contribute ideas and collaborate responsibly.' },
  ];
  return <section id="about" className="relative px-4 py-10 sm:py-16">
    <div className="mx-auto max-w-5xl">
      <header className="mb-12 max-w-3xl">
        <p className="mono-label text-[10px] tracking-[0.24em] text-arcane-200">{es ? '01 / IDENTIDAD' : '01 / IDENTITY'}</p>
        <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">{es ? 'Una mirada creativa, en construcción' : 'A creative perspective, taking shape'}</h2>
        <p className="mt-5 text-base leading-8 text-slate-200">{es ? 'Soy InochiNoAijo. Me interesan el diseño de ropa, los uniformes, la decoración de espacios y la creatividad visual. Me atrae la posibilidad de comunicar ideas y construir una identidad a través de los colores, las formas, los materiales y los detalles.' : 'I am InochiNoAijo. I am interested in clothing design, uniforms, space decoration and visual creativity. I am drawn to communicating ideas and building identity through colours, shapes, materials and details.'}</p>
        <p className="mt-4 text-sm leading-7 text-slate-400">{es ? 'Este portafolio es un espacio para presentar mis intereses, documentar mi proceso y reunir trabajos cuando tenga propuestas propias listas para compartir. No pretende mostrar una trayectoria que todavía estoy construyendo, sino dar una imagen clara de mi motivación y de la dirección en la que quiero avanzar.' : 'This portfolio is a place to present my interests, document my process and collect work as I develop original pieces worth sharing. It does not pretend to show a career I am still building; it offers an honest picture of my motivation and the direction I want to pursue.'}</p>
      </header>
      <section className="mb-12">
        <h3 className="mb-5 font-display text-xl font-semibold text-white">{es ? 'Lo que me interesa' : 'What interests me'}</h3>
        <div className="grid gap-4 md:grid-cols-3">{cards.map(({icon:Icon,title,text})=><article key={title} className="rounded-[1.5rem] border border-white/10 bg-[#15141d]/80 p-6"><span className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-arcane-300/20 bg-arcane-400/10 text-arcane-200"><Icon className="h-5 w-5"/></span><h4 className="font-display text-lg font-semibold text-white">{title}</h4><p className="mt-3 text-sm leading-7 text-slate-400">{text}</p></article>)}</div>
      </section>
      <section className="mb-12">
        <h3 className="mb-5 font-display text-xl font-semibold text-white">{es ? 'Cómo quiero avanzar' : 'How I want to grow'}</h3>
        <div className="grid gap-4 md:grid-cols-3">{values.map(({icon:Icon,title,text},i)=><article key={title} className="rounded-[1.5rem] border border-white/[0.09] bg-white/[0.035] p-6"><div className="mb-5 flex items-center justify-between"><Icon className="h-5 w-5 text-arcane-200"/><span className="mono-label text-[10px] text-slate-600">0{i+1}</span></div><h4 className="font-display text-lg font-semibold text-white">{title}</h4><p className="mt-3 text-sm leading-7 text-slate-400">{text}</p></article>)}</div>
      </section>
      <aside className="rounded-[1.75rem] border border-arcane-300/20 bg-gradient-to-br from-[#282137]/90 via-[#191722]/90 to-[#11131a]/95 p-6 sm:p-8">
        <p className="mono-label text-[10px] tracking-[0.2em] text-arcane-200">{es ? 'OBJETIVO' : 'GOAL'}</p>
        <h3 className="mt-3 font-display text-2xl font-semibold text-white">{es ? 'Convertir el interés en experiencia' : 'Turn interest into experience'}</h3>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">{es ? 'Quiero prepararme para oportunidades relacionadas con la decoración y el diseño de ropa, donde pueda aportar creatividad, iniciativa, responsabilidad y disposición para aprender y trabajar en equipo.' : 'I want to prepare for opportunities related to decoration and clothing design, where I can contribute creativity, initiative, responsibility and a willingness to learn and work as part of a team.'}</p>
      </aside>
    </div>
  </section>;
}
