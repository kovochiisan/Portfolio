"use client";
import { useEffect, useRef } from "react";

// Keep muted looping previews; only autoplay while in view.
export function usePreviewVisibility() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let visible = false;
    let resume = true;
    let wasVisible = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canView = () => {
      const fullscreen = document.fullscreenElement;
      return !document.hidden && (fullscreen ? fullscreen.contains(video) : visible);
    };
    const sync = () => {
      const eligible = canView();
      if (!eligible) {
        if (wasVisible) resume = !video.paused;
        video.pause();
      } else if (!wasVisible && resume && !reduced.matches) {
        video.play().catch(() => {});
      }
      if (reduced.matches && !video.paused && !wasVisible) video.pause();
      wasVisible = eligible;
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.2;
      sync();
    }, { threshold: [0, 0.2] });
    observer.observe(video);
    const reduceChanged = () => { if (reduced.matches) video.pause(); else if (canView() && resume) video.play().catch(() => {}); };
    document.addEventListener("visibilitychange", sync);
    document.addEventListener("fullscreenchange", sync);
    reduced.addEventListener("change", reduceChanged);
    const enforceVisibility = () => { if (!canView()) video.pause(); };
    video.addEventListener("play", enforceVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      document.removeEventListener("fullscreenchange", sync);
      reduced.removeEventListener("change", reduceChanged);
      video.removeEventListener("play", enforceVisibility);
      video.pause();
    };
  }, []);
  return ref;
}
