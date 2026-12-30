export default function Footer() {
  return <footer className="relative px-4 pb-8 pt-10">
    <div className="mx-auto max-w-6xl rounded-[1.8rem_1.2rem_1.8rem_1.2rem] border border-white/10 bg-[#151923]/85 px-6 py-8 shadow-2xl backdrop-blur-xl sm:px-9">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-bold tracking-tight text-white">REM <span className="text-rem-300">&</span> RAM <span className="ml-1 font-mono text-[9px] font-normal tracking-[.2em] text-slate-400">FANMADE</span></p>
          <p className="mt-2 max-w-2xl text-xs leading-6 text-slate-400">Proyecto de fans, sin afiliación oficial con Re:Zero, sus autores, editoriales, estudios o titulares de derechos. Los nombres y materiales de terceros pertenecen a sus respectivos propietarios.</p>
        </div>
        <a href="#main-content" className="shrink-0 rounded-full border border-white/15 px-4 py-2 text-xs text-slate-300 transition hover:border-rem-300/40 hover:text-white">Volver arriba ↑</a>
      </div>
      <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-5 text-[10px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Rem & Ram FanMade. Proyecto no oficial.</span>
        <span>Hecho por fans, con respeto a la obra original.</span>
      </div>
    </div>
  </footer>;
}
