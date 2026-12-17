import { useEffect, useState } from 'react';
import { Menu, X, Home, User, Layers, Radio, Clock3, Mail } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';
import LanguageToggle from '@/i18n/LanguageToggle';

const SECTIONS = [
  { id: 'home', icon: Home, key: 'home' },
  { id: 'about', icon: User, key: 'about' },
  { id: 'stack', icon: Layers, key: 'stack' },
  { id: 'status', icon: Radio, key: 'status' },
  { id: 'hours', icon: Clock3, key: 'hours' },
  { id: 'contact', icon: Mail, key: 'contact' },
] as const;

export default function Navbar() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const navItems = SECTIONS.map(({ id, icon: Icon, key }) => ({
    id,
    label: t.nav[key as keyof typeof t.nav],
    Icon,
  }));

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-2' : 'py-4'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4">
        <nav aria-label={t.common.primaryNav}
          className={`flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 ${
            scrolled
              ? 'bg-night-900/80 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(10,6,18,0.6)]'
              : 'bg-transparent border border-transparent'
          }`}
        >
          <a
            href="#home"
            className="rounded-full px-3 py-1.5 font-display text-lg font-bold text-white transition-colors hover:text-arcane-300"
          >
            Inochi<span className="text-arcane-400">NoAijo</span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                  active === id
                    ? 'bg-arcane-500/20 text-arcane-300'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <LanguageToggle compact />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? t.common.closeNavigation : t.common.openNavigation}
              className="md:hidden rounded-full border border-white/10 bg-night-800/60 p-2.5 text-slate-300 backdrop-blur-md transition-colors hover:text-white"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {mobileOpen && (
          <div id="mobile-navigation" className="md:hidden mt-2 overflow-hidden rounded-3xl border border-white/10 bg-night-900/90 backdrop-blur-xl">
            {navItems.map(({ id, label, Icon }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-5 py-3.5 text-sm font-medium transition-colors ${
                  active === id ? 'text-arcane-300 bg-arcane-500/10' : 'text-slate-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
