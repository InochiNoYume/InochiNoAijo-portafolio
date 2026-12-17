import { useLang } from '@/i18n/LangContext';
import PageFrame from '@/components/PageFrame';
const projects = [
  {name:'YumemiBot',typeEs:'Bot de Discord',typeEn:'Discord bot',descEs:'Proyecto de bot orientado a comunidades, con identidad propia y funciones en evolución.',descEn:'A community-oriented bot project with its own identity and evolving features.',statusEs:'En desarrollo',statusEn:'In development',url:'https://github.com/InochiNoYume/yumemi-sakura'},
  {name:'Rem & Ram — Fanmade',typeEs:'Experiencia web',typeEn:'Web experience',descEs:'Sitio fanmade centrado en una experiencia visual cuidada, accesibilidad y rendimiento.',descEn:'A fan-made website focused on visual craft, accessibility and performance.',statusEs:'En desarrollo',statusEn:'In development',url:'https://github.com/InochiNoYume/web-rem-ram-fanmade'},
  {name:'CEE 2027',typeEs:'Sitio institucional de candidatura',typeEn:'Student campaign website',descEs:'Experiencia web para una candidatura estudiantil independiente, con foco en información y participación.',descEn:'A website for an independent student campaign, focused on information and participation.',statusEs:'Proyecto web',statusEn:'Web project',url:'https://github.com/InochiNoYume/candidatura-cee2027'},
];
export default function ProjectsPage() {
  const {lang}=useLang(); const es=lang==='es';
  return <PageFrame index="03" eyebrow={es?'TRABAJO Y EXPERIMENTOS':'WORK & EXPERIMENTS'} title={es?'Proyectos':'Projects'} description={es?'Una selección de proyectos y experimentos. Los estados indican su situación general y no implican que estén terminados.':'A selection of projects and experiments. Status labels describe their general state and do not imply completion.'}>
    <div className="grid gap-5 md:grid-cols-2">
      {projects.map((p,i)=><article key={p.name} className="group relative overflow-hidden rounded-[1.7rem] border border-white/10 bg-gradient-to-br from-[#252130]/80 to-[#11131a]/80 p-6 sm:p-8">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-arcane-400/[0.08] blur-3xl transition group-hover:bg-arcane-300/[0.15]"/>
        <div className="relative">
          <div className="flex items-center justify-between gap-3"><span className="mono-label text-[10px] text-slate-500">0{i+1} / PROJECT</span><span className="rounded-full border border-arcane-300/20 bg-arcane-300/[0.07] px-3 py-1 text-[10px] text-arcane-200">{es?p.statusEs:p.statusEn}</span></div>
          <p className="mt-8 text-xs uppercase tracking-[0.18em] text-arcane-200">{es?p.typeEs:p.typeEn}</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-white">{p.name}</h2>
          <p className="mt-4 min-h-20 text-sm leading-7 text-slate-400">{es?p.descEs:p.descEn}</p>
          <a href={p.url} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-arcane-300/40 hover:text-white">{es?'Ver repositorio':'View repository'} <span aria-hidden="true">↗</span></a>
        </div>
      </article>)}
    </div>
    <p className="mt-7 text-xs leading-6 text-slate-500">{es?'Los repositorios enlazados pueden cambiar con el tiempo. Las descripciones se actualizarán a medida que cada proyecto avance.':'Linked repositories may change over time. Descriptions will be updated as each project progresses.'}</p>
  </PageFrame>;
}
