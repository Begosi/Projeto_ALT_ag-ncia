"use client";

import { useEffect, useRef } from "react";

export default function CinematicCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const onMouseMove = (e: MouseEvent) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest(".interactive-hover") ||
        target.closest(".portfolio-card")
      ) {
        cursor.style.width = "45px";
        cursor.style.height = "45px";
        cursor.style.backgroundColor = "rgba(57, 255, 20, 0.2)";
        cursor.style.borderColor = "#39ff14";
        cursor.style.mixBlendMode = "normal";
        cursor.style.boxShadow = "0 0 20px rgba(57, 255, 20, 0.6)";
      } else {
        cursor.style.width = "20px";
        cursor.style.height = "20px";
        cursor.style.backgroundColor = "transparent";
        cursor.style.borderColor = "#e3e2e2";
        cursor.style.mixBlendMode = "difference";
        cursor.style.boxShadow = "none";
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", onMouseOver);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
    };
  }, []);

  return <div id="custom-cursor" ref={cursorRef} className="hidden md:block" />;
}
