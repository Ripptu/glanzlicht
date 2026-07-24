import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { cn } from '@/src/lib/utils';

export function BackgroundVideo({ className }: { className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const src = "https://stream.mux.com/s8pMcOvMQXc4GD6AX4e1o01xFogFxipmuKltNfSYza0200.m3u8";
  const posterSrc = "https://image.mux.com/s8pMcOvMQXc4GD6AX4e1o01xFogFxipmuKltNfSYza0200/thumbnail.jpg?time=0";
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    // No need to add resize listener if we just want initial check for performance
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const video = videoRef.current;
    if (!video) return;

    if (Hls.isSupported()) {
      const hls = new Hls({
        capLevelToPlayerSize: true,
        maxLoadingDelay: 4,
        minAutoBitrate: 0,
        lowLatencyMode: true,
      });
      hls.loadSource(src);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(e => console.error("Auto-play prevented:", e));
      });
      
      return () => {
        hls.destroy();
      };
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // For Safari where HLS is natively supported
      video.src = src;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch(e => console.error("Auto-play prevented:", e));
      });
    }
  }, [isMobile]);

  if (isMobile) {
    return (
      <img 
        src={posterSrc}
        alt="Background"
        className={cn("absolute inset-0 w-full h-full object-cover", className)}
      />
    );
  }

  return (
    <video
      ref={videoRef}
      muted
      autoPlay
      loop
      playsInline
      poster={posterSrc}
      className={cn("absolute inset-0 w-full h-full object-cover", className)}
    />
  );
}
