"use client";
import { useEffect, useRef } from "react";

// Preserve muted looping previews but do not autoplay outside the viewport.
export function usePreviewVisibility() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let visible = false;
    let resume = true;
    let previouslyEligible = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      const fullscreen = document.fullscreenElement;
      const eligible = !document.hidden && (fullscreen === video || (!fullscreen && visible)) && !reduced.matches;
      if (eligible && !previouslyEligible && resume) video.play().catch(() => {});
      if (!eligible && previouslyEligible) {
        resume = !video.paused;
        video.pause();
      }
      previouslyEligible = eligible;
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting && entry.intersectionRatio >= 0.2; sync(); }, { threshold: [0, 0.2] });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    document.addEventListener("fullscreenchange", sync);
    reduced.addEventListener("change", sync);
    const enforceVisibility = () => { if (document.hidden || (!visible && document.fullscreenElement !== video)) video.pause(); };
    video.addEventListener("play", enforceVisibility);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); document.removeEventListener("fullscreenchange", sync); reduced.removeEventListener("change", sync); video.removeEventListener("play", enforceVisibility); video.pause(); };
  }, []);
  return ref;
}
