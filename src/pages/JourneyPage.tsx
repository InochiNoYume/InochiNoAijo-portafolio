import { useLang } from '@/i18n/LangContext';
import PageFrame from '@/components/PageFrame';
const milestones = [
 {date:'01',titleEs:'Exploración y fundamentos',titleEn:'Exploration and foundations',descEs:'Aprendizaje inicial de programación, herramientas digitales y estructura de proyectos.',descEn:'Early learning in programming, digital tools and project structure.'},
 {date:'02',titleEs:'Primeros proyectos',titleEn:'First projects',descEs:'Experimentación con bots, comunidades online y experiencias web personales.',descEn:'Experimenting with bots, online communities and personal web experiences.'},
 {date:'03',titleEs:'Construcción y mejora',titleEn:'Building and refining',descEs:'Práctica de organización del código, diseño, accesibilidad, rendimiento y control de versiones.',descEn:'Practising code organization, design, accessibility, performance and version control.'},
 {date:'04',titleEs:'Próximos objetivos',titleEn:'Next goals',descEs:'Consolidar proyectos funcionales, documentar procesos y ampliar conocimientos de desarrollo.',descEn:'Consolidating working projects, documenting processes and expanding development skills.'},
];
export default function JourneyPage(){
 const {lang}=useLang(); const es=lang==='es';
 return <PageFrame index="04" eyebrow={es?'BITÁCORA':'FIELD NOTES'} title={es?'Trayectoria y aprendizaje':'Journey & learning'} description={es?'Una bitácora honesta del proceso: no es un currículum de logros, sino una forma de mostrar qué estoy explorando y hacia dónde quiero avanzar.':'An honest log of the process: not a résumé of achievements, but a way to show what I am exploring and where I want to go.'}>
  <div className="relative ml-2 border-l border-arcane-300/25 pl-7 sm:ml-5 sm:pl-10">
   {milestones.map((m,i)=><article key={m.date} className="relative pb-10 last:pb-0">
    <span className="absolute -left-[2.18rem] top-1 flex h-8 w-8 items-center justify-center rounded-full border border-arcane-300/30 bg-[#171520] font-mono text-[10px] text-arcane-200 sm:-left-[3.18rem]">{m.date}</span>
    <div className="rounded-[1.5rem] border border-white/[0.09] bg-white/[0.025] p-6 sm:p-7">
     <p className="mono-label text-[10px] text-slate-500">{es?'ETAPA':'STAGE'} 0{i+1}</p>
     <h2 className="mt-3 font-display text-xl font-semibold text-white">{es?m.titleEs:m.titleEn}</h2>
     <p className="mt-3 text-sm leading-7 text-slate-400">{es?m.descEs:m.descEn}</p>
    </div>
   </article>)}
  </div>
 </PageFrame>;
}
