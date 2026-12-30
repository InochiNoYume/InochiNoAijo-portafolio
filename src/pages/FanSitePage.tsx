import { useEffect } from 'react';
import { useLang } from '@/i18n/LangContext';

const pages: Record<string, { number: string; title: string; intro: string; detail: string }> = {
  '/personajes': { number: '01', title: 'Personajes', intro: 'Rem y Ram, dos hermanas con personalidades, capacidades y recorridos propios.', detail: 'Esta sección reunirá perfiles, relaciones, rasgos de personalidad, habilidades y referencias de cada personaje. El contenido se organizará con etiquetas de adaptación y avisos de spoilers.' },
  '/universo': { number: '02', title: 'Universo', intro: 'Contexto, lugares, conceptos y elementos del mundo de Re:Zero.', detail: 'Un espacio para explicar el contexto narrativo y los conceptos relevantes, diferenciando la información del anime, la novela ligera, el manga y materiales complementarios.' },
  '/cronologia': { number: '03', title: 'Cronología', intro: 'Acontecimientos ordenados para comprender cómo se desarrolla la historia.', detail: 'La cronología se estructurará por temporada, arco y adaptación. Cada entrada indicará su procedencia y el nivel de spoiler antes de mostrar información sensible de la trama.' },
  '/favoritos': { number: '04', title: 'Favoritos de Rem y Ram', intro: 'Escenas, recuerdos y momentos especiales de ambas hermanas.', detail: 'Colecciones independientes para Rem, Ram y momentos compartidos, con contexto de episodio o capítulo y filtros para recorrerlas.' },
  '/galeria': { number: '05', title: 'Galería', intro: 'Una colección visual dedicada a Rem y Ram.', detail: 'Las imágenes se publicarán con información de procedencia, autoría y permisos cuando corresponda. No se dará por autorizada una obra por el simple hecho de estar disponible en internet.' },
  '/multimedia': { number: '06', title: 'Multimedia', intro: 'Contenido audiovisual y referencias relacionadas con las hermanas.', detail: 'La sección distinguirá material oficial, material promocional y contenido fanmade, respetando los derechos de sus titulares y evitando alojar material sin autorización.' },
  '/noticias': { number: '07', title: 'Noticias', intro: 'Novedades del proyecto y publicaciones relacionadas con Re:Zero.', detail: 'Las publicaciones mostrarán fecha, fuente y contexto. Las noticias externas se enlazarán a su publicación original.' },
  '/comunidad': { number: '08', title: 'Comunidad', intro: 'Una mirada curada a la cultura fan que rodea a Rem y Ram.', detail: 'No será una red social ni un foro. Reunirá recomendaciones, opiniones editoriales, fanarts y creaciones compartidas únicamente con permiso y atribución.' },
  '/guia': { number: '09', title: 'Guía', intro: 'Orientación para recorrer las adaptaciones y entender las referencias.', detail: 'Incluirá una guía de lectura y visionado, convenciones editoriales, fuentes y un sistema de spoilers para identificar temporada, arco y adaptación.' },
  '/acerca': { number: '10', title: 'Acerca de', intro: 'Un proyecto independiente creado por admiración a Rem y Ram.', detail: 'Aquí se explicarán el propósito fanmade, los criterios de selección, las fuentes, los créditos, los derechos de terceros y las vías para solicitar correcciones o retirada de contenido.' },
};

export default function FanSitePage() {
  const { lang } = useLang();
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  const page = pages[path];
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [path]);
  if (!page) return null;
  return <main id="main-content" className="relative min-h-[75vh] px-5 pb-28 pt-36 sm:px-8 lg:px-12">
    <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-rem-400/[.08] blur-[100px]" />
    <div className="relative mx-auto max-w-6xl">
      <p className="mono-label text-[10px] tracking-[.24em] text-rem-200">{page.number} / REM & RAM FANMADE</p>
      <h1 className="mt-5 max-w-4xl font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">{page.title}</h1>
      <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-200">{page.intro}</p>
      <div className="mt-12 grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
        <section className="rounded-[1.8rem_1.2rem_1.8rem_1.2rem] border border-white/10 bg-[#171c27]/85 p-7 shadow-2xl sm:p-9">
          <p className="font-mono text-[9px] tracking-[.2em] text-ram-200">{lang === 'es' ? 'EN PREPARACIÓN' : 'IN PREPARATION'}</p>
          <p className="mt-5 text-sm leading-8 text-slate-300">{page.detail}</p>
        </section>
        <aside className="rounded-[1.8rem_1.2rem_1.8rem_1.2rem] border border-rem-300/15 bg-gradient-to-br from-rem-400/[.10] to-[#171c27]/90 p-7 sm:p-9">
          <p className="font-mono text-[9px] tracking-[.2em] text-rem-200">{lang === 'es' ? 'CRITERIO EDITORIAL' : 'EDITORIAL STANDARD'}</p>
          <p className="mt-5 text-sm leading-7 text-slate-300">{lang === 'es' ? 'La información se publicará de forma gradual, con referencias claras y avisos de spoilers. No se presentará contenido sin verificar ni material de terceros sin revisar su procedencia.' : 'Information will be published gradually, with clear references and spoiler warnings. Unverified claims and third-party material with unclear provenance will not be presented as approved content.'}</p>
          <a href="/" className="mt-7 inline-flex items-center gap-2 text-xs font-semibold text-rem-200 hover:text-white">← {lang === 'es' ? 'Volver al inicio' : 'Back home'}</a>
        </aside>
      </div>
    </div>
  </main>;
}
