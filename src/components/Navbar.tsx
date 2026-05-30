"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";

const NAV_LINKS = [
  { label: "Início", href: "#hero" },
  { label: "Portfólio", href: "#portfolio-3d-pin" },
  { label: "Estratégia", href: "#strategy-section" },
  { label: "Quem Somos", href: "#about-section" },
  { label: "Contato", href: "#closing-section" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      // Animate overlay + sidebar in
      gsap.to(overlayRef.current, { opacity: 1, duration: 0.4, ease: "power2.out" });
      gsap.to(sidebarRef.current, { x: 0, duration: 0.5, ease: "power3.out" });
      // Stagger links
      gsap.fromTo(
        linksRef.current.filter(Boolean),
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.4, stagger: 0.07, ease: "power3.out", delay: 0.2 }
      );
    } else {
      document.body.style.overflow = "";
      gsap.to(sidebarRef.current, { x: "-100%", duration: 0.4, ease: "power3.in" });
      gsap.to(overlayRef.current, { opacity: 0, duration: 0.3, ease: "power2.in" });
    }
  }, [isOpen]);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 400);
  };

  const handleContactClick = () => {
    const el = document.querySelector("#closing-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="glass-panel fixed top-0 w-full z-50 transition-all duration-300">
        <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop h-20 w-full max-w-container-max mx-auto">
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center justify-center text-on-surface hover:text-primary-container transition-colors interactive-hover group"
            aria-label="Abrir menu"
          >
            <span className="material-symbols-outlined text-[32px] group-hover:scale-110 transition-transform">
              menu
            </span>
          </button>

          <div className="flex items-center justify-center relative w-24 h-10">
            <Image
              alt="ALT Logo"
              fill
              className="object-contain drop-shadow-[0_0_15px_rgba(57,255,20,0.6)]"
              src="/logo.png"
              priority
            />
          </div>

          <button
            onClick={handleContactClick}
            className="font-label-mono text-xs uppercase text-primary-container font-bold hover:scale-105 transition-all duration-300 active:scale-95 px-5 py-2 glass-panel rounded-full interactive-hover"
          >
            Contate-nos
          </button>
        </div>
      </header>

      {/* Overlay backdrop */}
      <div
        ref={overlayRef}
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[60] pointer-events-none opacity-0"
        style={{ pointerEvents: isOpen ? "auto" : "none" }}
      />

      {/* Sidebar drawer */}
      <nav
        ref={sidebarRef}
        className="fixed top-0 left-0 h-full w-[320px] max-w-[85vw] bg-surface-container-lowest/95 backdrop-blur-xl z-[70] flex flex-col border-r border-surface-container-highest/30 shadow-[5px_0_40px_rgba(0,0,0,0.6)]"
        style={{ transform: "translateX(-100%)" }}
      >
        {/* Sidebar header */}
        <div className="flex items-center justify-between px-8 h-20 border-b border-surface-container-highest/20">
          <div className="relative w-20 h-8">
            <Image alt="ALT Logo" fill className="object-contain" src="/logo.png" />
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-on-surface hover:text-primary-container transition-colors"
            aria-label="Fechar menu"
          >
            <span className="material-symbols-outlined text-[28px]">close</span>
          </button>
        </div>

        {/* Nav links */}
        <div className="flex flex-col gap-1 px-6 py-8 flex-1">
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.href}
              ref={(el) => {
                linksRef.current[index] = el;
              }}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              href={link.href}
              className="text-on-surface/80 hover:text-primary-container font-headline-md text-2xl uppercase tracking-wider py-4 px-4 rounded-xl hover:bg-surface-container-highest/20 transition-all duration-300 cursor-pointer border-b border-surface-container-highest/10 last:border-0"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Sidebar footer */}
        <div className="px-8 py-8 border-t border-surface-container-highest/20">
          <button
            onClick={() => handleNavClick("#closing-section")}
            className="glass-button w-full text-surface font-headline-lg-mobile text-lg font-bold px-6 py-4 uppercase tracking-wider hover:bg-surface-tint transition-all duration-300 rounded-2xl neon-glow text-center"
          >
            Mudar de Altitude
          </button>
          <p className="text-on-surface-variant/50 text-xs text-center mt-4 font-label-mono uppercase tracking-widest">
            Agência ALT © {new Date().getFullYear()}
          </p>
        </div>
      </nav>
    </>
  );
}
