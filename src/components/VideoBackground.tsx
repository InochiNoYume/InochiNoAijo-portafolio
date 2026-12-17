import { useEffect, useRef, useState } from 'react';

export default function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoOk, setVideoOk] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => setVideoOk(false));
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-night-950" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(114,57,224,0.22),transparent_30%),radial-gradient(circle_at_82%_12%,rgba(196,165,245,0.12),transparent_24%),linear-gradient(145deg,#0a0612_0%,#120b1e_48%,#08050e_100%)]" />
      <div className="absolute -left-[18vw] top-[8vh] h-[54vh] w-[54vh] rounded-full bg-arcane-700/25 blur-[110px] animate-drift" />
      <div className="absolute -right-[16vw] top-[42vh] h-[48vh] w-[48vh] rounded-full bg-arcane-500/20 blur-[120px] animate-drift [animation-delay:-7s]" />
      <div className="absolute left-[38%] -bottom-[24vh] h-[52vh] w-[52vh] rounded-full bg-glow/10 blur-[120px] animate-pulse-slow" />
      <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(196,165,245,0.7)_1px,transparent_1px)] [background-size:34px_34px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      <div className="absolute -left-1/4 top-1/3 h-px w-2/3 rotate-[28deg] bg-gradient-to-r from-transparent via-arcane-300/20 to-transparent blur-sm animate-scan" />
      <div className="absolute -right-1/4 bottom-1/4 h-px w-2/3 -rotate-[24deg] bg-gradient-to-r from-transparent via-arcane-400/20 to-transparent blur-sm animate-scan [animation-delay:-4s]" />

      {videoOk && (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-screen"
          src="/videos/Madoka%20Magica%20-%20The%20Battle%20Pentagram%E3%80%8CTransformation%20Scene%20~%20Homura%20Akemi%E3%80%8D.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onError={() => setVideoOk(false)}
        />
      )}

      <div className="absolute inset-0 bg-night-950/65 backdrop-blur-[5px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-night-950/45 via-transparent to-night-950" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px)] [background-size:100%_4px] opacity-20" />
    </div>
  );
}
