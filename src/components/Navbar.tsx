import { useEffect, useState } from 'react';
import { Menu, X, Home, User, Layers, Radio, Clock3, MessageCircle, FolderKanban, Route } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';
import LanguageToggle from '@/i18n/LanguageToggle';

const ITEMS = [
 {href:'/',icon:Home,key:'home'},
 {href:'/about',icon:User,key:'about'},
 {href:'/stack',icon:Layers,key:'stack'},
 {href:'/projects',icon:FolderKanban,key:'projects'},
 {href:'/journey',icon:Route,key:'journey'},
 {href:'/status',icon:Radio,key:'status'},
 {href:'/availability',icon:Clock3,key:'hours'},
 {href:'/contact',icon:MessageCircle,key:'contact'},
] as const;

export default function Navbar() {
 const {t}=useLang();
 const [scrolled,setScrolled]=useState(false);
 const [mobileOpen,setMobileOpen]=useState(false);
 useEffect(()=>{
  const onScroll=()=>setScrolled(window.scrollY>24);
  window.addEventListener('scroll',onScroll,{passive:true});
  return ()=>window.removeEventListener('scroll',onScroll);
 },[]);
 const currentPath=window.location.pathname;
 const active=currentPath.length>1 && currentPath.endsWith('/') ? currentPath.slice(0,-1) : currentPath;
 const navItems=ITEMS.map(({href,icon:Icon,key})=>({href,Icon,label:t.nav[key as keyof typeof t.nav]}));
 return <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled?'py-2':'py-4'}`}>
  <div className="mx-auto max-w-7xl px-4 lg:px-8">
   <nav aria-label={t.common.primaryNav} className={`flex items-center justify-between rounded-full px-3 py-2.5 transition-all duration-500 ${scrolled?'border border-white/10 bg-night-900/85 shadow-[0_8px_32px_rgba(10,6,18,0.6)] backdrop-blur-xl':'border border-transparent bg-transparent'}`}>
    <a href="/" className="shrink-0 rounded-full px-3 py-1.5 font-display text-lg font-bold text-white hover:text-arcane-300">Inochi<span className="text-arcane-400">NoAijo</span></a>
    <div className="hidden items-center gap-0.5 xl:flex">
     {navItems.map(({href,label})=><a key={href} href={href} aria-current={active===href?'page':undefined} className={`whitespace-nowrap rounded-full px-2.5 py-2 text-[11px] font-medium transition 2xl:px-3 2xl:text-xs ${active===href?'bg-arcane-500/20 text-arcane-200':'text-slate-400 hover:bg-white/5 hover:text-white'}`}>{label}</a>)}
    </div>
    <div className="flex shrink-0 items-center gap-2"><LanguageToggle compact/><button onClick={()=>setMobileOpen(!mobileOpen)} aria-expanded={mobileOpen} aria-controls="mobile-navigation" aria-label={mobileOpen?t.common.closeNavigation:t.common.openNavigation} className="rounded-full border border-white/10 bg-night-800/60 p-2.5 text-slate-300 backdrop-blur-md hover:text-white xl:hidden">{mobileOpen?<X className="h-5 w-5"/>:<Menu className="h-5 w-5"/>}</button></div>
   </nav>
   {mobileOpen&&<div id="mobile-navigation" className="mt-2 grid grid-cols-2 gap-1 overflow-hidden rounded-3xl border border-white/10 bg-night-900/95 p-2 shadow-2xl backdrop-blur-xl sm:grid-cols-3 xl:hidden">
    {navItems.map(({href,label,Icon})=><a key={href} href={href} onClick={()=>setMobileOpen(false)} aria-current={active===href?'page':undefined} className={`flex items-center gap-2 rounded-2xl px-3 py-3 text-xs font-medium transition ${active===href?'bg-arcane-500/15 text-arcane-200':'text-slate-300 hover:bg-white/5'}`}><Icon className="h-4 w-4 shrink-0"/>{label}</a>)}
   </div>}
  </div>
 </header>;
}
