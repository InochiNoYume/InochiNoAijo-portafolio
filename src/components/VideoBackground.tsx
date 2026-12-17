import { useEffect, useRef, useState } from 'react';

const VIDEO_SOURCE = '/videos/Madoka%20Magica%20-%20The%20Battle%20Pentagram%E3%80%8CTransformation%20Scene%20~%20Homura%20Akemi%E3%80%8D.mp4';

export default function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setMotionAllowed(!preference.matches);

    syncPreference();
    preference.addEventListener('change', syncPreference);
    return () => preference.removeEventListener('change', syncPreference);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const dataSaver = Boolean(connection?.saveData || connection?.effectiveType === 'slow-2g' || connection?.effectiveType === '2g');

    if (!motionAllowed || videoFailed || dataSaver) {
      video.pause();
      if (!motionAllowed) video.currentTime = 0;
      return;
    }

    const mobile = window.matchMedia('(max-width: 640px)').matches;
    // A slightly quicker playback keeps the ambient loop lively without feeling frantic.
    video.playbackRate = mobile ? 1.22 : 1.12;

    const syncVisibility = () => {
      if (document.hidden) video.pause();
      else if (motionAllowed && !videoFailed) video.play().catch(() => undefined);
    };
    document.addEventListener('visibilitychange', syncVisibility);

    video.play().catch(() => {
      // If autoplay is blocked, keep the still poster and CSS atmosphere.
    });

    return () => document.removeEventListener('visibilitychange', syncVisibility);
  }, [motionAllowed, videoFailed]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-night-950" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_20%,rgba(167,139,250,0.16),transparent_34%),radial-gradient(ellipse_at_82%_12%,rgba(216,212,229,0.09),transparent_28%),linear-gradient(145deg,#101116_0%,#171520_48%,#0b0c11_100%)]" />
      <div className="absolute -left-[18vw] top-[8vh] h-[54vh] w-[54vh] rounded-full bg-arcane-700/15 blur-[100px] animate-drift" />
      <div className="absolute -right-[16vw] top-[42vh] h-[48vh] w-[48vh] rounded-full bg-arcane-500/12 blur-[110px] animate-drift [animation-delay:-7s]" />
      <div className="absolute left-[38%] -bottom-[24vh] h-[52vh] w-[52vh] rounded-full bg-glow/8 blur-[110px] animate-pulse-slow" />

      <video
        ref={videoRef}
        className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${motionAllowed && !videoFailed ? 'opacity-50 sm:opacity-[0.42]' : 'opacity-0'}`}
        src={VIDEO_SOURCE}
        poster="/images/images_(1).jpeg"
        autoPlay
        loop
        muted
        playsInline
        playsInline
        preload="metadata"
        disablePictureInPicture
        onError={() => setVideoFailed(true)}
      >
      </video>

      <div className="absolute inset-0 bg-[#101116]/25" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#101116]/20 via-[#101116]/5 to-[#101116]/65" />
      <div className="absolute inset-0 opacity-[0.16] [background-image:radial-gradient(rgba(216,212,229,0.55)_1px,transparent_1px)] [background-size:36px_36px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px)] [background-size:100%_4px] opacity-15" />
    </div>
  );
}
