import { useEffect, useState } from 'react';
import { Menu, X, Home, Users, Globe2, Clock3, Heart, Images, Film, Newspaper, MessagesSquare, Compass, Info } from 'lucide-react';
import LanguageToggle from '@/i18n/LanguageToggle';

const ITEMS = [
  { href: '/', label: 'Inicio', icon: Home },
  { href: '/personajes', label: 'Personajes', icon: Users },
  { href: '/universo', label: 'Universo', icon: Globe2 },
  { href: '/cronologia', label: 'Cronología', icon: Clock3 },
  { href: '/favoritos', label: 'Favoritos', icon: Heart },
  { href: '/galeria', label: 'Galería', icon: Images },
  { href: '/multimedia', label: 'Multimedia', icon: Film },
  { href: '/noticias', label: 'Noticias', icon: Newspaper },
  { href: '/comunidad', label: 'Comunidad', icon: MessagesSquare },
  { href: '/guia', label: 'Guía', icon: Compass },
  { href: '/acerca', label: 'Acerca de', icon: Info },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMobileOpen(false); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey); };
  }, []);
  useEffect(() => { setMobileOpen(false); }, [window.location.pathname]);
  const active = window.location.pathname.replace(/\/$/, '') || '/';
  return <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'py-2' : 'py-4'}`}>
    <div className="mx-auto max-w-[1500px] px-3 sm:px-5 xl:px-8">
      <nav aria-label="Navegación principal" className={`flex items-center justify-between gap-3 rounded-[1.4rem] px-3 py-2.5 transition-all duration-500 ${scrolled ? 'border border-white/10 bg-[#10131b]/90 shadow-2xl backdrop-blur-xl' : 'border border-white/[0.06] bg-[#10131b]/55 backdrop-blur-lg'}`}>
        <a href="/" className="flex shrink-0 items-center gap-2 rounded-xl px-2 py-1.5" aria-label="Rem y Ram, inicio">
          <span className="font-display text-xl font-bold tracking-tight text-white">REM<span className="text-rem-300"> & </span>RAM</span>
          <span className="hidden border-l border-white/15 pl-2 font-mono text-[9px] tracking-[.18em] text-slate-400 sm:block">FANMADE</span>
        </a>
        <div className="hidden items-center gap-0.5 2xl:flex">
          {ITEMS.map(({ href, label }) => <a key={href} href={href} aria-current={active === href ? 'page' : undefined} className={`whitespace-nowrap rounded-xl px-2 py-2 text-[11px] font-medium transition ${active === href ? 'bg-white/10 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>{label}</a>)}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <LanguageToggle compact />
          <button type="button" onClick={() => setMobileOpen(v => !v)} aria-expanded={mobileOpen} aria-controls="mobile-navigation" aria-label={mobileOpen ? 'Cerrar navegación' : 'Abrir navegación'} className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-200 hover:bg-white/10 2xl:hidden">{mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
        </div>
      </nav>
      {mobileOpen && <nav id="mobile-navigation" aria-label="Navegación móvil" className="mt-2 grid max-h-[75vh] grid-cols-2 gap-1 overflow-y-auto rounded-2xl border border-white/10 bg-[#10131b]/[.97] p-2 shadow-2xl backdrop-blur-xl sm:grid-cols-3 2xl:hidden">
        {ITEMS.map(({ href, label, icon: Icon }) => <a key={href} href={href} onClick={() => setMobileOpen(false)} aria-current={active === href ? 'page' : undefined} className={`flex items-center gap-2 rounded-xl px-3 py-3 text-xs font-medium transition ${active === href ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5'}`}><Icon className="h-4 w-4 shrink-0" />{label}</a>)}
      </nav>}
    </div>
  </header>;
}
