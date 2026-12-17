import { Component, lazy, Suspense, useEffect, useState, type ComponentType, type ErrorInfo, type ReactNode } from 'react';
import { LangProvider, useLang } from '@/i18n/LangContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import VideoBackground from '@/components/VideoBackground';
import ErrorPage from '@/pages/ErrorPage';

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
const normalizePath = (value: string) => value.length > 1 && value.endsWith('/') ? value.slice(0, -1) : value;
const routes: Record<string, RouteComponent> = {
  '/': HomePage, '/about': AboutPage, '/stack': StackPage, '/projects': ProjectsPage,
  '/journey': JourneyPage, '/status': StatusPage, '/availability': HoursPage, '/contact': ContactPage,
};

class AppErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('INOCHI application rendering error:', error, info.componentStack);
  }
  render() {
    return this.state.hasError ? <ErrorPage code="500" /> : this.props.children;
  }
}

function Site() {
  const { lang } = useLang();
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));
  const [offline, setOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const onPop = () => setPath(normalizePath(window.location.pathname));
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const anchor = target.closest('a');
      if (!anchor || anchor.target === '_blank' || event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.hash) return;
      event.preventDefault();
      window.history.pushState({}, '', url.pathname);
      setPath(normalizePath(url.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    const onOffline = () => setOffline(true);
    const onOnline = () => setOffline(false);
    window.addEventListener('popstate', onPop);
    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('online', onOnline);
      document.removeEventListener('click', onClick);
    };
  }, []);

  useEffect(() => {
    const titles: Record<string, string> = lang === 'es'
      ? { '/': 'InochiNoAijo — Portafolio personal', '/about': 'Sobre mí — InochiNoAijo', '/stack': 'Tecnologías — InochiNoAijo', '/projects': 'Proyectos — InochiNoAijo', '/journey': 'Trayectoria — InochiNoAijo', '/status': 'En desarrollo — InochiNoAijo', '/availability': 'Disponibilidad — InochiNoAijo', '/contact': 'Contacto — InochiNoAijo', '/terms': 'Términos de uso — InochiNoAijo', '/privacy': 'Privacidad — InochiNoAijo', '/403': 'Acceso restringido — InochiNoAijo', '/404': 'Página no encontrada — InochiNoAijo', '/500': 'Error interno — InochiNoAijo', '/503': 'Sin conexión — InochiNoAijo' }
      : { '/': 'InochiNoAijo — Personal portfolio', '/about': 'About me — InochiNoAijo', '/stack': 'Technologies — InochiNoAijo', '/projects': 'Projects — InochiNoAijo', '/journey': 'Journey — InochiNoAijo', '/status': 'In progress — InochiNoAijo', '/availability': 'Availability — InochiNoAijo', '/contact': 'Contact — InochiNoAijo', '/terms': 'Terms of use — InochiNoAijo', '/privacy': 'Privacy — InochiNoAijo', '/403': 'Access restricted — InochiNoAijo', '/404': 'Page not found — InochiNoAijo', '/500': 'Internal error — InochiNoAijo', '/503': 'Offline — InochiNoAijo' };
    document.title = titles[path] || (lang === 'es' ? 'Página no encontrada — InochiNoAijo' : 'Page not found — InochiNoAijo');
  }, [path, lang]);

  const isLegal = path === '/terms' || path === '/privacy';
  const errorCode = path === '/403' ? '403' : path === '/500' ? '500' : path === '/503' || offline ? '503' : '404';
  const Page = routes[path];

  return <>
    <VideoBackground />
    <div className="relative z-10 min-h-screen">
      <Navbar />
      <AppErrorBoundary><Suspense fallback={<main className="flex min-h-[70vh] items-center justify-center px-6 pt-28"><p className="mono-label text-xs tracking-[0.2em] text-arcane-200">INOCHI — LOADING</p></main>}>
        {offline ? <ErrorPage code="503" /> : isLegal
          ? <LegalRoutePage page={path === '/terms' ? 'terms' : 'privacy'} />
          : Page ? <Page /> : <ErrorPage code={errorCode} />}
      </Suspense></AppErrorBoundary>
      <Footer onOpenLegal={(page) => {
        const destination = page === 'terms' ? '/terms' : '/privacy';
        window.history.pushState({}, '', destination);
        setPath(destination);
        window.scrollTo({ top: 0, behavior: 'instant' });
      }} />
      <BackToTop />
    </div>
  </>;
}
export default function App() { return <LangProvider><Site /></LangProvider>; }
