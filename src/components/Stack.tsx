import { Armchair, Palette, Ruler, Shirt } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

export default function Stack() {
  const { lang } = useLang();
  const es = lang === 'es';
  const areas = [
    { icon: Shirt, n: '01', title: es ? 'Diseño de prendas' : 'Garment design', text: es ? 'Explorar siluetas, combinaciones, detalles y la relación entre estética, identidad y uso cotidiano.' : 'Exploring silhouettes, combinations, details and the relationship between appearance, identity and everyday use.' },
    { icon: Ruler, n: '02', title: es ? 'Diseño de uniformes' : 'Uniform design', text: es ? 'Me interesa cómo una prenda puede representar una identidad y responder a las necesidades de quienes la utilizan.' : 'I am interested in how a garment can express an identity and respond to the needs of the people who wear it.' },
    { icon: Palette, n: '03', title: es ? 'Color y composición' : 'Colour & composition', text: es ? 'Investigar paletas, contrastes, texturas y recursos visuales para comunicar una idea.' : 'Exploring palettes, contrast, textures and visual elements to communicate an idea.' },
    { icon: Armchair, n: '04', title: es ? 'Decoración de espacios' : 'Space decoration', text: es ? 'Observar cómo la distribución, los objetos y los materiales pueden transformar un ambiente.' : 'Looking at how layout, objects and materials can transform a space.' },
  ];
  return <section id="stack" className="relative px-4 py-10 sm:py-16"><div className="mx-auto max-w-5xl">
    <header className="mb-10 max-w-3xl"><p className="mono-label text-[10px] tracking-[0.24em] text-arcane-200">{es ? '02 / ÁREAS DE INTERÉS' : '02 / AREAS OF INTEREST'}</p><h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">{es ? 'Diseño, detalle y expresión' : 'Design, detail and expression'}</h2><p className="mt-4 text-base leading-8 text-slate-300/80">{es ? 'Estas son las áreas que despiertan mi curiosidad y en las que quiero seguir desarrollando conocimientos. Las presento como intereses y objetivos de aprendizaje, no como especialidades profesionales.' : 'These are the areas that spark my curiosity and where I want to keep developing my knowledge. I present them as interests and learning goals, not professional specialities.'}</p></header>
    <div className="grid gap-4 sm:grid-cols-2">{areas.map(({icon:Icon,n,title,text})=><article key={n} className="rounded-[1.6rem] border border-white/10 bg-gradient-to-br from-white/[0.065] to-[#11131a]/75 p-6 transition duration-300 hover:-translate-y-1 hover:border-arcane-300/30 sm:p-7"><div className="mb-7 flex items-center justify-between"><span className="mono-label text-[10px] tracking-[0.2em] text-slate-500">{n} — INOCHI</span><span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-arcane-300/20 bg-arcane-400/10 text-arcane-200"><Icon className="h-5 w-5"/></span></div><h3 className="font-display text-xl font-semibold text-white">{title}</h3><p className="mt-3 text-sm leading-7 text-slate-400">{text}</p></article>)}</div>
    <p className="mt-7 rounded-2xl border-l-2 border-arcane-300/60 bg-white/[0.025] px-5 py-4 text-sm leading-7 text-slate-400">{es ? 'A medida que avance, esta sección incorporará aprendizajes concretos, pruebas visuales y trabajos propios. No se mostrarán niveles inventados ni porcentajes de habilidad.' : 'As I progress, this section will include concrete learning, visual explorations and original work. It will not use invented skill levels or percentages.'}</p>
  </div></section>;
}
