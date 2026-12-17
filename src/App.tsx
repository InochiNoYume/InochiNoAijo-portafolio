import { lazy, Suspense, useEffect, useState, type ComponentType } from 'react';
import { LangProvider, useLang } from '@/i18n/LangContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import VideoBackground from '@/components/VideoBackground';

const HomePage = lazy(() => import('@/pages/HomePage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const StackPage = lazy(() => import('@/pages/StackPage'));
const ProjectsPage = lazy(() => import('@/pages/ProjectsPage'));
const JourneyPage = lazy(() => import('@/pages/JourneyPage'));
const StatusPage = lazy(() => import('@/pages/StatusPage'));
const HoursPage = lazy(() => import('@/pages/HoursPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const LegalRoutePage = lazy(() => import('@/pages/LegalRoutePage'));

type RouteComponent = ComponentType;
const normalizePath = (value: string) =>
  value.length > 1 && value.endsWith('/') ? value.slice(0, -1) : value;

const routes: Record<string, RouteComponent> = {
  '/': HomePage,
  '/about': AboutPage,
  '/stack': StackPage,
  '/projects': ProjectsPage,
  '/journey': JourneyPage,
  '/status': StatusPage,
  '/availability': HoursPage,
  '/contact': ContactPage,
};

function Site() {
  const { lang } = useLang();
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPop = () => setPath(normalizePath(window.location.pathname));
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const anchor = target.closest('a');
      if (!anchor || anchor.target === '_blank' || event.defaultPrevented ||
          event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.hash) return;

      event.preventDefault();
      window.history.pushState({}, '', url.pathname);
      setPath(normalizePath(url.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    window.addEventListener('popstate', onPop);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('popstate', onPop);
      document.removeEventListener('click', onClick);
    };
  }, []);

  useEffect(() => {
    const titles = lang === 'es'
      ? { '/': 'InochiNoAijo — Portafolio personal', '/about': 'Sobre mí — InochiNoAijo', '/stack': 'Tecnologías — InochiNoAijo', '/projects': 'Proyectos — InochiNoAijo', '/journey': 'Trayectoria — InochiNoAijo', '/status': 'En desarrollo — InochiNoAijo', '/availability': 'Disponibilidad — InochiNoAijo', '/contact': 'Contacto — InochiNoAijo', '/terms': 'Términos de uso — InochiNoAijo', '/privacy': 'Privacidad — InochiNoAijo' }
      : { '/': 'InochiNoAijo — Personal portfolio', '/about': 'About me — InochiNoAijo', '/stack': 'Technologies — InochiNoAijo', '/projects': 'Projects — InochiNoAijo', '/journey': 'Journey — InochiNoAijo', '/status': 'In progress — InochiNoAijo', '/availability': 'Availability — InochiNoAijo', '/contact': 'Contact — InochiNoAijo', '/terms': 'Terms of use — InochiNoAijo', '/privacy': 'Privacy — InochiNoAijo' };
    document.title = titles[path as keyof typeof titles] || '404 — InochiNoAijo';
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = lang === 'es'
      ? 'Portafolio personal de InochiNoAijo: proyectos, aprendizaje, desarrollo de software y experimentos digitales.'
      : 'InochiNoAijo personal portfolio: projects, learning, software development and digital experiments.';
  }, [path, lang]);

  const isLegal = path === '/terms' || path === '/privacy';
  const Page = routes[path];

  return (
    <>
      {path === '/' && <VideoBackground />}
      <div className="relative z-10 min-h-screen">
        <Navbar />
        <Suspense fallback={
          <main className="flex min-h-[70vh] items-center justify-center px-6 pt-28">
            <p className="mono-label text-xs tracking-[0.2em] text-arcane-200">INOCHI — LOADING</p>
          </main>
        }>
          {isLegal
            ? <LegalRoutePage page={path === '/terms' ? 'terms' : 'privacy'} />
            : Page
              ? <Page />
              : <main id="main-content" className="flex min-h-screen flex-col items-center justify-center px-6 pt-24 text-center">
                  <p className="mono-label text-xs text-arcane-200">404 / NOT FOUND</p>
                  <h1 className="mt-4 font-display text-4xl font-semibold text-white">404</h1>
                  <a href="/" className="mt-6 rounded-full border border-white/15 px-5 py-3 text-sm text-slate-200">Volver al inicio</a>
                </main>
          }
        </Suspense>
        <Footer onOpenLegal={(page) => {
          const destination = page === 'terms' ? '/terms' : '/privacy';
          window.history.pushState({}, '', destination);
          setPath(destination);
          window.scrollTo({ top: 0, behavior: 'instant' });
        }} />
      </div>
    </>
  );
}

export default function App() {
  return <LangProvider><Site /></LangProvider>;
}
