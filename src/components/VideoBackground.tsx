import { useEffect, useRef, useState } from 'react';

const VIDEO_SOURCE = '/videos/Madoka%20Magica%20-%20The%20Battle%20Pentagram%E3%80%8CTransformation%20Scene%20~%20Homura%20Akemi%E3%80%8D.mp4';
type NetworkInformation = { saveData?: boolean; effectiveType?: string; addEventListener?: (type: string, listener: () => void) => void; removeEventListener?: (type: string, listener: () => void) => void };
type NavigatorWithConnection = Navigator & { connection?: NetworkInformation };

export default function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [dataSaver, setDataSaver] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setMotionAllowed(!preference.matches);
    syncPreference();
    preference.addEventListener('change', syncPreference);
    return () => preference.removeEventListener('change', syncPreference);
  }, []);

  useEffect(() => {
    const connection = (navigator as NavigatorWithConnection).connection;
    const syncDataSaver = () => setDataSaver(Boolean(connection?.saveData || connection?.effectiveType === 'slow-2g' || connection?.effectiveType === '2g'));
    syncDataSaver();
    connection?.addEventListener?.('change', syncDataSaver);
    return () => connection?.removeEventListener?.('change', syncDataSaver);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!motionAllowed || videoFailed || dataSaver) {
      video.pause();
      if (!motionAllowed) video.currentTime = 0;
      return;
    }
    const mobile = window.matchMedia('(max-width: 640px)').matches;
    video.playbackRate = mobile ? 1.16 : 1.1;
    video.muted = true;
    let scrollIdleTimer: number | undefined;
    const ambient = video.parentElement;
    const resumePlayback = () => {
      if (document.hidden) return;
      ambient?.classList.remove('is-scrolling');
      video.play().catch(() => undefined);
    };
    const pauseDuringScroll = () => {
      // Replace the moving video layer with its lightweight poster while scrolling.
      ambient?.classList.add('is-scrolling');
      video.pause();
      window.clearTimeout(scrollIdleTimer);
      scrollIdleTimer = window.setTimeout(resumePlayback, 420);
    };
    const syncVisibility = () => {
      if (document.hidden) {
        video.pause();
        window.clearTimeout(scrollIdleTimer);
      } else {
        resumePlayback();
      }
    };

    window.addEventListener('scroll', pauseDuringScroll, { passive: true });
    document.addEventListener('visibilitychange', syncVisibility);
    resumePlayback();
    return () => {
      window.removeEventListener('scroll', pauseDuringScroll);
      document.removeEventListener('visibilitychange', syncVisibility);
      window.clearTimeout(scrollIdleTimer);
      ambient?.classList.remove('is-scrolling');
    };
  }, [motionAllowed, videoFailed, dataSaver]);

  const showVideo = motionAllowed && !videoFailed && !dataSaver;
  return <div className="inochi-ambient pointer-events-none fixed inset-0 z-0 overflow-hidden bg-night-950" aria-hidden="true">
    <div className="absolute inset-0 bg-[linear-gradient(145deg,#101116_0%,#171520_48%,#0b0c11_100%)]" />
    <div className="inochi-ambient__poster absolute inset-0" />
    <video ref={videoRef} className={`inochi-ambient__video absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${showVideo ? 'opacity-[0.24] sm:opacity-[0.3]' : 'opacity-0'}`} src={VIDEO_SOURCE} poster="/images/images_(1).jpeg" loop muted playsInline preload="none" disablePictureInPicture onError={() => setVideoFailed(true)} />
    <div className="absolute inset-0 bg-[#101116]/45" />
    <div className="absolute inset-0 bg-gradient-to-b from-[#101116]/25 to-[#101116]/70" />
  </div>;
}
