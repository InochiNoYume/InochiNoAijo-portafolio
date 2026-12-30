import { Component, lazy, Suspense, useEffect, useState, type ComponentType, type ErrorInfo, type ReactNode } from 'react';
import { LangProvider, useLang } from '@/i18n/LangContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import ErrorPage from '@/pages/ErrorPage';

const HomePage = lazy(() => import('@/pages/HomePage'));
const FanSitePage = lazy(() => import('@/pages/FanSitePage'));

type RouteComponent = ComponentType;
const normalizePath = (value: string) => value.length > 1 && value.endsWith('/') ? value.slice(0, -1) : value;
const routePaths = new Set(['/', '/personajes', '/universo', '/cronologia', '/favoritos', '/galeria', '/multimedia', '/noticias', '/comunidad', '/guia', '/acerca']);

class AppErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Rem & Ram FanMade rendering error:', error, info.componentStack);
  }
  render() { return this.state.hasError ? <ErrorPage code="500" /> : this.props.children; }
}

function Site() {
  const { lang } = useLang();
  const [location, setLocation] = useState(() => ({ path: normalizePath(window.location.pathname), key: window.location.href }));
  const [offline, setOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const syncLocation = () => setLocation({ path: normalizePath(window.location.pathname), key: window.location.href });
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target as HTMLElement;
      const anchor = target.closest('a');
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      event.preventDefault();
      window.history.pushState({}, '', url);
      syncLocation();
      if (url.hash) requestAnimationFrame(() => document.getElementById(decodeURIComponent(url.hash.slice(1)))?.scrollIntoView());
      else window.scrollTo({ top: 0, behavior: 'instant' });
    };
    const onOffline = () => setOffline(true);
    const onOnline = () => setOffline(false);
    window.addEventListener('popstate', syncLocation);
    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('popstate', syncLocation);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('online', onOnline);
      document.removeEventListener('click', onClick);
    };
  }, []);

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Rem & Ram — FanMade',
      '/personajes': 'Personajes — Rem & Ram FanMade',
      '/universo': 'Universo — Rem & Ram FanMade',
      '/cronologia': 'Cronología — Rem & Ram FanMade',
      '/favoritos': 'Favoritos de Rem y Ram — FanMade',
      '/galeria': 'Galería — Rem & Ram FanMade',
      '/multimedia': 'Multimedia — Rem & Ram FanMade',
      '/noticias': 'Noticias — Rem & Ram FanMade',
      '/comunidad': 'Comunidad — Rem & Ram FanMade',
      '/guia': 'Guía — Rem & Ram FanMade',
      '/acerca': 'Acerca de — Rem & Ram FanMade',
    };
    document.title = titles[location.path] || 'Página no encontrada — Rem & Ram FanMade';
    document.documentElement.lang = lang === 'es' ? 'es' : 'en';
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = location.path === '/'
      ? 'Un sitio fanmade dedicado a Rem y Ram de Re:Zero. Personajes, universo, cronología, galería, multimedia y comunidad de fans.'
      : 'Explora contenido fanmade sobre Rem y Ram y el universo de Re:Zero.';
  }, [location.path, lang]);

  const knownRoute = routePaths.has(location.path);
  const Page: RouteComponent | null = location.path === '/' ? HomePage : knownRoute ? FanSitePage : null;

  return <div className="site-shell min-h-screen">
    <Navbar />
    <AppErrorBoundary>
      <Suspense fallback={<main id="main-content" className="flex min-h-[70vh] items-center justify-center px-6 pt-32"><p className="mono-label text-xs tracking-[0.2em] text-rem-200">REM & RAM // CARGANDO</p></main>}>
        {offline ? <ErrorPage code="503" /> : Page ? <Page /> : <ErrorPage code="404" />}
      </Suspense>
    </AppErrorBoundary>
    <Footer />
    <BackToTop />
  </div>;
}

export default function App() { return <LangProvider><Site /></LangProvider>; }
