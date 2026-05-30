"use client";

import { useEffect, useRef, useCallback } from "react";

export default function ScrollProgressBar() {
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const rafId = useRef<number>(0);

  // Update fill height based on scroll position
  const updateScroll = useCallback(() => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (fillRef.current) {
      fillRef.current.style.height = `${progress}%`;
    }
  }, []);

  // Mouse-reactive glow that follows cursor Y along the bar
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!trackRef.current || !glowRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const relY = e.clientY - rect.top;
    const clampedY = Math.max(0, Math.min(relY, rect.height));

    glowRef.current.style.top = `${clampedY}px`;
    glowRef.current.style.opacity = "1";
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (glowRef.current) {
      glowRef.current.style.opacity = "0";
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(updateScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateScroll(); // initial

    const track = trackRef.current;
    if (track) {
      track.addEventListener("mousemove", handleMouseMove);
      track.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId.current);
      if (track) {
        track.removeEventListener("mousemove", handleMouseMove);
        track.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [updateScroll, handleMouseMove, handleMouseLeave]);

  return (
    <div
      ref={trackRef}
      className="fixed right-0 top-0 h-full z-[45] flex items-stretch cursor-pointer"
      style={{ width: "14px" }}
      onClick={(e) => {
        // Click to scroll to that position on the page
        const rect = e.currentTarget.getBoundingClientRect();
        const ratio = (e.clientY - rect.top) / rect.height;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo({ top: ratio * docHeight, behavior: "smooth" });
      }}
    >
      {/* Track background — very subtle */}
      <div className="absolute inset-0 w-[3px] right-[5px] left-auto bg-white/[0.04] rounded-full" />

      {/* Filled progress line */}
      <div
        ref={fillRef}
        className="absolute top-0 right-[5px] w-[3px] rounded-full transition-[height] duration-100 ease-out"
        style={{
          height: "0%",
          background: "linear-gradient(to bottom, #39ff14, #2bdc0f)",
          boxShadow: "0 0 6px rgba(57, 255, 20, 0.5), 0 0 14px rgba(57, 255, 20, 0.2)",
        }}
      />

      {/* Mouse-following glow hotspot */}
      <div
        ref={glowRef}
        className="absolute right-0 pointer-events-none transition-opacity duration-300"
        style={{
          width: "14px",
          height: "80px",
          transform: "translateY(-50%)",
          opacity: 0,
          background:
            "radial-gradient(ellipse at center, rgba(57,255,20,0.7) 0%, rgba(57,255,20,0.25) 40%, transparent 70%)",
          filter: "blur(2px)",
        }}
      />
    </div>
  );
}
