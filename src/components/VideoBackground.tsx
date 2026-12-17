import { useEffect, useRef, useState } from 'react';

export default function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoOk, setVideoOk] = useState(true);
  const [motionAllowed, setMotionAllowed] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopViewport = window.matchMedia('(min-width: 768px)');
    const updatePlaybackPreference = () => {
      setMotionAllowed(!reducedMotion.matches && desktopViewport.matches);
    };

    updatePlaybackPreference();
    reducedMotion.addEventListener('change', updatePlaybackPreference);
    desktopViewport.addEventListener('change', updatePlaybackPreference);

    return () => {
      reducedMotion.removeEventListener('change', updatePlaybackPreference);
      desktopViewport.removeEventListener('change', updatePlaybackPreference);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !motionAllowed) return;

    video.play().catch(() => setVideoOk(false));
  }, [motionAllowed]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-night-950" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(167,139,250,0.13),transparent_32%),radial-gradient(circle_at_82%_12%,rgba(216,212,229,0.07),transparent_26%),linear-gradient(145deg,#101116_0%,#171920_48%,#0b0c11_100%)]" />
      <div className="absolute -left-[18vw] top-[8vh] h-[54vh] w-[54vh] rounded-full bg-arcane-700/15 blur-[100px] animate-drift" />
      <div className="absolute -right-[16vw] top-[42vh] h-[48vh] w-[48vh] rounded-full bg-arcane-500/12 blur-[110px] animate-drift [animation-delay:-7s]" />
      <div className="absolute left-[38%] -bottom-[24vh] h-[52vh] w-[52vh] rounded-full bg-glow/8 blur-[110px] animate-pulse-slow" />
      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(216,212,229,0.55)_1px,transparent_1px)] [background-size:36px_36px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />

      {motionAllowed && videoOk && (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-screen"
          src="/videos/Madoka%20Magica%20-%20The%20Battle%20Pentagram%E3%80%8CTransformation%20Scene%20~%20Homura%20Akemi%E3%80%8D.mp4"
          poster="/images/images_(1).jpeg"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onError={() => setVideoOk(false)}
        />
      )}

      <div className="absolute inset-0 bg-night-950/70" />
      <div className="absolute inset-0 bg-gradient-to-b from-night-950/45 via-transparent to-night-950" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px)] [background-size:100%_4px] opacity-15" />
    </div>
  );
}
