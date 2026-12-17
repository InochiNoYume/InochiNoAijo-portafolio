import { ArrowLeft, Home, RefreshCw } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

const content = {
  es: {
    '403': { eyebrow: 'ACCESO RESTRINGIDO', title: 'Este espacio está cerrado.', description: 'No tienes permiso para acceder a este contenido. Si crees que se trata de un error, vuelve al inicio e inténtalo desde allí.', action: 'Volver al inicio' },
    '404': { eyebrow: 'SEÑAL PERDIDA · 404', title: 'Esta página no existe.', description: 'La dirección puede haber cambiado o el contenido ya no está disponible. No pasa nada: podemos encontrar otro camino.', action: 'Volver al inicio' },
    '500': { eyebrow: 'FALLO INTERNO · 500', title: 'Algo no salió como debía.', description: 'Se produjo un problema al mostrar esta página. Puedes intentarlo de nuevo o regresar al inicio.', action: 'Intentar de nuevo' },
    '503': { eyebrow: 'CONEXIÓN INTERRUMPIDA · 503', title: 'No hay conexión disponible.', description: 'Parece que la conexión se interrumpió. Comprueba tu red e inténtalo otra vez.', action: 'Reintentar' },
  },
  en: {
    '403': { eyebrow: 'ACCESS RESTRICTED', title: 'This space is closed.', description: 'You do not have permission to access this content. If you think this is a mistake, return home and try again.', action: 'Back to home' },
    '404': { eyebrow: 'SIGNAL LOST · 404', title: 'This page does not exist.', description: 'The address may have changed or the content is no longer available. Let’s find another way.', action: 'Back to home' },
    '500': { eyebrow: 'INTERNAL ERROR · 500', title: 'Something went wrong.', description: 'A problem occurred while displaying this page. You can try again or return home.', action: 'Try again' },
    '503': { eyebrow: 'CONNECTION LOST · 503', title: 'No connection available.', description: 'It looks like the connection was interrupted. Check your network and try again.', action: 'Retry' },
  },
};

export default function ErrorPage({ code = '404' }: { code?: '403' | '404' | '500' | '503' }) {
  const { lang } = useLang();
  const text = content[lang === 'es' ? 'es' : 'en'][code];
  const retry = code === '500' || code === '503';
  return (
    <main id="main-content" className="relative flex min-h-[82vh] items-center justify-center px-5 pb-20 pt-32">
      <section className="relative w-full max-w-3xl overflow-hidden rounded-[2.4rem_1.35rem_2.4rem_1.35rem] border border-white/10 bg-gradient-to-br from-[#282238]/85 via-[#171722]/90 to-[#101116]/95 px-7 py-14 text-center shadow-[0_30px_100px_rgba(0,0,0,.38)] sm:px-14 sm:py-20">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-violet-400/10 blur-[85px]" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-fuchsia-300/[0.07] blur-[80px]" />
        <div className="relative">
          <p className="mono-label text-[10px] tracking-[.25em] text-arcane-200">{text.eyebrow}</p>
          <p className="mt-8 font-display text-7xl font-bold tracking-[-.08em] text-white sm:text-9xl">{code}</p>
          <h1 className="mx-auto mt-5 max-w-xl font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">{text.title}</h1>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-slate-300/80 sm:text-base">{text.description}</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="/" className="inline-flex items-center justify-center gap-2 rounded-full bg-arcane-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-arcane-400">
              <Home className="h-4 w-4" />{text.action}
            </a>
            {retry && <button type="button" onClick={() => window.location.reload()} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm text-slate-200 transition hover:border-arcane-300/40 hover:text-white">
              <RefreshCw className="h-4 w-4" />{lang === 'es' ? 'Recargar página' : 'Reload page'}
            </button>}
            {code === '404' && <a href="/projects" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm text-slate-200 transition hover:border-arcane-300/40 hover:text-white">
              <ArrowLeft className="h-4 w-4" />{lang === 'es' ? 'Explorar proyectos' : 'Explore projects'}
            </a>}
          </div>
          <p className="mono-label mt-12 text-[9px] tracking-[.22em] text-slate-500">INOCHI NO AIJO · DIGITAL SPACE</p>
        </div>
      </section>
    </main>
  );
}
