import { useEffect, useRef, useState } from 'react';

const VIDEO_SOURCE = '/videos/homura.mp4';

export default function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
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
    if (!motionAllowed || videoFailed) {
      video.pause();
      return;
    }
    const mobile = window.matchMedia('(max-width: 640px)').matches;
    video.playbackRate = mobile ? 1.2 : 1.12;
    video.muted = true;
    const tryPlayback = () => {
      if (!document.hidden) video.play().catch(() => setVideoReady(false));
    };
    const syncVisibility = () => {
      if (document.hidden) video.pause();
      else tryPlayback();
    };
    document.addEventListener('visibilitychange', syncVisibility);
    tryPlayback();
    return () => document.removeEventListener('visibilitychange', syncVisibility);
  }, [motionAllowed, videoFailed]);

  const showVideo = motionAllowed && videoReady && !videoFailed;
  return <div className="inochi-ambient pointer-events-none fixed inset-0 z-0 overflow-hidden bg-night-950" aria-hidden="true">
    <div className="inochi-ambient__poster absolute inset-0 transition-opacity duration-700" style={{ opacity: showVideo ? 0 : 0.42 }} />
    <video
      ref={videoRef}
      className={`inochi-ambient__video absolute inset-0 h-full w-full object-cover object-center ${showVideo ? 'opacity-[0.28] sm:opacity-[0.34]' : 'opacity-0'}`}
      src={VIDEO_SOURCE}
      poster="/images/images_(1).jpeg"
      loop
      muted
      playsInline
      preload={motionAllowed ? 'auto' : 'none'}
      autoPlay={motionAllowed}
      disablePictureInPicture
      onCanPlay={() => setVideoReady(true)}
      onPlaying={() => setVideoReady(true)}
      onError={() => setVideoFailed(true)}
    />
    <div className="absolute inset-0 bg-[#101116]/30" />
    <div className="absolute inset-0 bg-gradient-to-b from-[#101116]/16 via-[#101116]/[0.06] to-[#101116]/40" />
  </div>;
}
