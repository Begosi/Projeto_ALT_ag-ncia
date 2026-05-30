"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const vignetteRef = useRef<HTMLDivElement>(null);
  const topBarRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // 1. Setup pre-reveal locked cinematic states
      gsap.set(".mask-reveal", { y: "115%", scaleY: 1.3, transformOrigin: "bottom center" });
      gsap.set([logoRef.current, paragraphRef.current, buttonRef.current], { opacity: 0, y: 30 });

      // Top and bottom cinematic widescreen bars covering screen equally like shutters
      gsap.set(topBarRef.current, { height: "50vh" });
      gsap.set(bottomBarRef.current, { height: "50vh" });

      // 2. Pre-reveal Tension sequence (1.5 seconds delay)
      const tl = gsap.timeline({ delay: 1.5 });

      // Widescreen crop shutters opening slowly and completely
      tl.to([topBarRef.current, bottomBarRef.current], {
        height: "0vh",
        duration: 1.8,
        ease: "power4.inOut",
      }, 0);

      // Vignette softening
      tl.to(vignetteRef.current, {
        opacity: 0.35,
        duration: 2.2,
        ease: "power3.out",
      }, 0);

      // Headline Mask Reveal with Squash & Stretch
      tl.to(".mask-reveal", {
        y: "0%",
        scaleY: 1.0,
        duration: 1.4,
        stagger: 0.25,
        ease: "power4.out",
      }, 0.3);

      // Fade in rest of layout details
      tl.to([logoRef.current, paragraphRef.current, buttonRef.current], {
        opacity: 1,
        y: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: "power3.out",
      }, 0.6);

      // Indicator entry
      tl.to(indicatorRef.current, {
        opacity: 1,
        duration: 1.0,
        ease: "power2.out",
      }, 1.6);
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center px-margin-mobile md:px-margin-desktop text-center overflow-hidden pt-20"
    >
      {/* Cinematic Widescreen Letterbox Bars */}
      <div ref={topBarRef} id="cinematic-bar-top" className="cinematic-bar" />
      <div ref={bottomBarRef} id="cinematic-bar-bottom" className="cinematic-bar" />

      {/* Cinematic Background Video and Neon Aesthetic Grid */}
      <div className="absolute inset-0 z-0 bg-surface-container-lowest overflow-hidden">
        {/* Floating Neon Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(57,255,20,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(57,255,20,0.02)_1px,transparent_1px)] bg-[size:50px_50px] z-0 pointer-events-none" />

        {/* Pulsing Neon Green Ambient Glow Balls */}
        <div className="neon-glow-ball w-[500px] h-[500px] -top-20 -left-20 animate-pulse z-0 pointer-events-none" />
        <div className="neon-glow-ball w-[600px] h-[600px] bottom-0 right-0 animate-pulse z-0 pointer-events-none" style={{ animationDuration: "6s" }} />

        {/* Glowing Neon Lines */}
        <div className="neon-line top-1/3 z-0 pointer-events-none" />
        <div className="neon-line top-2/3 z-0 pointer-events-none" style={{ animationDelay: "1s" }} />

        <video
          autoPlay
          loop
          muted
          playsInline
          src="/WhatsApp%20Video%202026-05-29%20at%2016.01.46.mp4"
          className="absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-luminosity z-10 scale-105"
        />
        {/* Tension pre-reveal vignette */}
        <div
          ref={vignetteRef}
          id="hero-vignette"
          className="absolute inset-0 bg-[radial-gradient(circle,transparent_20%,rgba(12,13,13,0.95)_100%)] z-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background z-20" />
      </div>

      <div className="relative z-20 flex flex-col items-center max-w-[1000px] mt-section-gap">
        {/* Logo with interactive elastic stretch */}
        <div
          ref={logoRef}
          className="w-32 h-32 mb-12 relative drop-shadow-[0_0_30px_rgba(57,255,20,0.8)]"
        >
          <Image
            alt="ALT Logo"
            fill
            className="object-contain"
            src="/logo.png"
            priority
          />
        </div>

        <h1
          ref={headlineRef}
          className="text-5xl md:text-[80px] font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-500 mb-8 tracking-tighter uppercase leading-none drop-shadow-2xl"
        >
          <span className="mask-reveal-wrap">
            <span className="mask-reveal">Sua marca não</span>
          </span>
          <br />
          <span className="mask-reveal-wrap">
            <span className="mask-reveal">aparece no feed</span>
          </span>
          <br />
          <span className="mask-reveal-wrap">
            <span className="mask-reveal">deles.</span>
          </span>
        </h1>

        <p
          ref={paragraphRef}
          className="font-body-md text-body-md md:font-body-lg md:text-body-lg text-on-surface-variant max-w-2xl mb-12 glass-panel p-6 rounded-2xl"
        >
          Enquanto você lê isso, seu concorrente acabou de prender a atenção do seu cliente ideal. Nós mudamos o seu patamar através de estratégia e cinema.
        </p>

        {/* Container for button and scroll indicator */}
        <div className="flex flex-col items-center mt-8">
          <button
            ref={buttonRef}
            className="glass-button text-surface font-headline-lg-mobile text-[20px] font-bold px-12 py-6 uppercase tracking-wider hover:bg-surface-tint transition-all duration-300 rounded-2xl neon-glow btn-elastic interactive-hover animate-neon-pulse"
          >
            Mudar de Altitude
          </button>

          {/* Discrete animated timeline playhead indicator */}
          <div
            ref={indicatorRef}
            id="scroll-indicator"
            className="mt-4 flex flex-col items-center gap-2 cursor-pointer select-none interactive-hover opacity-0"
          >
            <span className="font-label-mono text-[10px] text-primary-container tracking-[0.2em] uppercase opacity-70">
              Scroll to Explore
            </span>
            <div className="w-[2px] h-10 bg-white/20 rounded-full overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-1/2 bg-primary-container shadow-[0_0_10px_#39ff14] rounded-full" />
            </div>
          </div>
        </div>
</div>
    </section>
  );
}
