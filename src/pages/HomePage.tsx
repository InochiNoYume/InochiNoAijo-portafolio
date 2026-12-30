import { ArrowDown, ArrowUpRight, Heart, Sparkles } from 'lucide-react';

const sections = [
  { href: '/personajes', n: '01', title: 'Personajes', text: 'Conoce a Rem y Ram: sus perfiles, vínculos y momentos clave.', tone: 'from-rem-400/15' },
  { href: '/universo', n: '02', title: 'Universo', text: 'Un recorrido por el mundo, sus conceptos y el contexto de Re:Zero.', tone: 'from-sky-400/15' },
  { href: '/cronologia', n: '03', title: 'Cronología', text: 'Ordena acontecimientos y descubre cómo se conectan los arcos.', tone: 'from-indigo-400/15' },
  { href: '/favoritos', n: '04', title: 'Favoritos de Rem y Ram', text: 'Escenas memorables, colecciones y momentos de ambas hermanas.', tone: 'from-pink-400/15' },
  { href: '/galeria', n: '05', title: 'Galería', text: 'Una selección visual organizada y acompañada de sus créditos.', tone: 'from-rose-400/15' },
  { href: '/multimedia', n: '06', title: 'Multimedia', text: 'Contenido audiovisual y referencias para explorar la serie.', tone: 'from-cyan-400/15' },
  { href: '/noticias', n: '07', title: 'Noticias', text: 'Novedades y publicaciones relacionadas con el proyecto y la obra.', tone: 'from-amber-400/15' },
  { href: '/comunidad', n: '08', title: 'Comunidad', text: 'Cultura fan, recomendaciones y creaciones compartidas con permiso.', tone: 'from-fuchsia-400/15' },
  { href: '/guia', n: '09', title: 'Guía', text: 'Orientación de lectura, adaptaciones y avisos de spoilers.', tone: 'from-violet-400/15' },
  { href: '/acerca', n: '10', title: 'Acerca de', text: 'Conoce el propósito, los criterios editoriales y los créditos del sitio.', tone: 'from-slate-400/15' },
];

export default function HomePage() {
  return <main id="main-content" className="relative">
    <section className="relative flex min-h-[min(900px,100svh)] items-center overflow-hidden px-5 pb-20 pt-36 sm:px-8 lg:px-12">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-40 top-24 h-[32rem] w-[32rem] rounded-full bg-rem-400/[.12] blur-[110px]" />
        <div className="absolute -right-32 top-36 h-[30rem] w-[30rem] rounded-full bg-ram-400/[.10] blur-[110px]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,14,20,.96)_0%,rgba(11,14,20,.75)_52%,rgba(11,14,20,.9)_100%)]" />
        <div className="absolute inset-0 opacity-[.08] [background-image:linear-gradient(rgba(255,255,255,.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.2)_1px,transparent_1px)] [background-size:72px_72px]" />
      </div>
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">
        <div className="max-w-3xl">
          <p className="eyebrow inline-flex items-center gap-2 rounded-full border border-rem-300/25 bg-rem-400/10 px-4 py-2 font-mono text-[10px] tracking-[.2em] text-rem-200"><Sparkles className="h-3.5 w-3.5" /> UN ESPACIO FANMADE DE RE:ZERO</p>
          <h1 className="mt-7 font-display text-6xl font-semibold leading-[.98] tracking-[-.055em] text-white sm:text-7xl lg:text-8xl">Dos hermanas.<br /><span className="text-rem-300">Dos formas</span><br /><span className="text-ram-300">de brillar.</span></h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">Un sitio de fans dedicado a Rem y Ram: sus historias, personalidades, escenas memorables y el lugar que ocupan en el universo de <em>Re:Zero − Starting Life in Another World</em>.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="/personajes" className="inline-flex items-center gap-2 rounded-full bg-rem-400 px-6 py-3.5 text-sm font-semibold text-[#10131a] transition hover:-translate-y-0.5 hover:bg-rem-300">Descubrir a las hermanas <ArrowUpRight className="h-4 w-4" /></a>
            <a href="#explorar" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.04] px-6 py-3.5 text-sm font-medium text-white transition hover:border-ram-300/40 hover:bg-white/[.08]">Explorar el sitio <ArrowDown className="h-4 w-4" /></a>
          </div>
          <p className="mt-8 font-mono text-[9px] tracking-[.18em] text-slate-500">FAN PROJECT · NO OFICIAL · ESPAÑOL</p>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-8 rounded-full border border-rem-300/20" />
          <div className="absolute inset-0 rounded-full border border-dashed border-ram-300/20" />
          <div className="relative grid aspect-square grid-cols-2 gap-3 p-5 sm:p-8">
            <div className="relative flex flex-col justify-end overflow-hidden rounded-[2.2rem_1rem_2.2rem_1rem] border border-rem-200/20 bg-gradient-to-br from-rem-300/25 via-[#1b2731] to-[#111720] p-5 shadow-2xl">
              <span className="font-mono text-[9px] tracking-[.2em] text-rem-200">01 / REM</span><span className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">Rem</span><span className="mt-1 text-xs text-slate-300">La hermana menor</span>
              <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full border border-rem-200/25" />
            </div>
            <div className="relative mt-12 flex flex-col justify-end overflow-hidden rounded-[1rem_2.2rem_1rem_2.2rem] border border-ram-200/20 bg-gradient-to-br from-ram-300/20 via-[#2b2029] to-[#17151d] p-5 shadow-2xl">
              <span className="font-mono text-[9px] tracking-[.2em] text-ram-200">02 / RAM</span><span className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">Ram</span><span className="mt-1 text-xs text-slate-300">La hermana mayor</span>
              <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full border border-ram-200/25" />
            </div>
          </div>
          <div className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-[#111720]/90 px-4 py-2 text-[10px] text-slate-300 shadow-xl backdrop-blur"><Heart className="h-3.5 w-3.5 text-ram-300" /> Juntas, siempre únicas</div>
        </div>
      </div>
    </section>
    <section id="explorar" className="relative px-5 pb-28 pt-16 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 border-b border-white/10 pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="mono-label text-[10px] tracking-[.24em] text-rem-200">RECORRIDO / 01—10</p><h2 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">Explora el universo</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">Cada sección reúne una parte distinta de este homenaje fanmade a Rem y Ram.</p></div>
          <span className="font-mono text-[10px] text-slate-500">REM × RAM · RE:ZERO</span>
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {sections.map(item => <a key={item.href} href={item.href} className={`group relative overflow-hidden rounded-[1.6rem] border border-white/[.09] bg-gradient-to-br ${item.tone} to-[#151923] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-2xl`}>
            <div className="flex items-center justify-between"><span className="font-mono text-[10px] tracking-[.2em] text-slate-500">{item.n} / SECTION</span><ArrowUpRight className="h-4 w-4 text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" /></div>
            <h3 className="mt-8 font-display text-2xl font-semibold text-white">{item.title}</h3><p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">{item.text}</p>
            <span className="mt-6 inline-block text-[10px] font-semibold uppercase tracking-[.16em] text-rem-200">Entrar en la sección →</span>
          </a>)}
        </div>
        <div className="mt-8 rounded-[1.6rem] border border-white/10 bg-[#151923]/80 p-6 sm:p-8">
          <p className="font-mono text-[9px] tracking-[.2em] text-ram-200">AVISO DE CONTENIDO</p><p className="mt-3 max-w-4xl text-sm leading-7 text-slate-300">El sitio incorporará avisos y controles de spoilers por temporada, arco y adaptación. Las referencias distinguirán el anime, la novela ligera, el manga y otras fuentes para que puedas identificar el origen de cada dato.</p>
        </div>
      </div>
    </section>
  </main>;
}
