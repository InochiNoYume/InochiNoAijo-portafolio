import { useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function Avatar({ size = 'lg' }: { size?: 'lg' | 'sm' }) {
  const [imgOk, setImgOk] = useState(true);
  const dims = size === 'lg' ? 'h-40 w-40 md:h-52 md:w-52' : 'h-12 w-12';
  const iconSize = size === 'lg' ? 'h-16 w-16 md:h-20 md:w-20' : 'h-6 w-6';

  return (
    <div className={`relative ${size === 'lg' ? 'animate-fade-up [animation-delay:100ms]' : ''}`}>
      {size === 'lg' && (
        <>
          <div className="avatar-halo absolute -inset-8 rounded-full" />
          <div className="absolute -inset-3 rounded-[2.75rem] border border-arcane-300/25" />
          <div className="absolute -inset-5 rounded-[3rem] border border-dashed border-arcane-400/20 animate-spin-slow" />
        </>
      )}
      <div
        className={`relative ${dims} overflow-hidden rounded-[2.25rem] border border-arcane-300/50 bg-night-800 glow-ring flex items-center justify-center transition-transform duration-700 hover:scale-[1.03]`}
      >
        {imgOk ? (
          <img
            src="/images/images_(1).jpeg"
            alt="InochiNoAijo profile picture"
            className="h-full w-full object-cover object-center"
            onError={() => setImgOk(false)}
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-1 text-arcane-300">
            <Sparkles className={iconSize} strokeWidth={1.2} />
            {size === 'lg' && (
              <span className="text-[10px] uppercase tracking-[0.3em] text-arcane-300/70">
                Inochi
              </span>
            )}
          </div>
        )}
        {size === 'lg' && <div className="absolute inset-0 bg-gradient-to-t from-night-950/35 via-transparent to-white/10" />}
      </div>
    </div>
  );
}
