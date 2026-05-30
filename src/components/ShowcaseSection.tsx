"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: string;
  title: string;
  category: string;
  subcategory: string;
  imageUrl: string;
  videoUrl: string;
}

const PROJECTS: Project[] = [
  {
    id: "alpha",
    title: "Projeto Alpha",
    category: "Fashion & Tech",
    subcategory: "Cinematic",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAnaVBoR1bzh90QyXQxSn-MZReFz_KVCPy_oBuuOpKrQqoE8arkXS1BdycI9V14j0N546G-5FdbptWMwipm4Xi0KTwdfnb-M-m8eIKjaloUNR4AV1QonWdIT1-dSgqVuP9Nk3tU_EwX46iZq4EHMQYqccmCI1f9FGD6xM2Nddpyfqi1kiUYfwsHAuS4ANWR4txvCOI28AC3mWd8HrtCpxtCXwRaIYpZo4m2HOPNo3pImu9dUQ8WYMz40qwfmHt0k-NeEaebDJSNDqjH",
    videoUrl: "https://player.vimeo.com/external/371433846.hd.mp4?s=2316e6d194511475c1de561f5f2479e0ecf79d01&profile_id=170&oauth2_token_id=57447761"
  },
  {
    id: "pulse",
    title: "Neon Pulse",
    category: "VFX Showreel",
    subcategory: "Estratégia",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBOS3c7xNrT0H958ZVvinpFTa00uzyvhVpk8xiXBZw2cjaMEpNnzTtFrSuBqB2xnhemL354O0ZJ5A-eutQXNFtmuc8UvJ2PfaHME-p-oOij-yAQAZVryP4uDc4KQdBZ-S_k7xZOnXRol-lE36bqMKr_kLOPE2yktiWN-NE13QPUjIQg_5b78hTJv3rkhsX33LKZnpzoTURMH5bY53AqFcyJOMixK2p-39fEEaoxTXruZBIyiRNAtWI1k35090fXOr2kVUL1vIZhX-CB",
    videoUrl: "https://player.vimeo.com/external/435674703.hd.mp4?s=6f41161902a1d158e17db097f11c772930162447&profile_id=174&oauth2_token_id=57447761"
  },
  {
    id: "alt",
    title: "Cinematic ALT",
    category: "Branding",
    subcategory: "Motion",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCcYcojS_fpptkSku99Ut7vInaXSTeY9DoEm9N55J94KL_6RxGCeyPjqPXxk60jHC8qBOdgvAC3oHG5-Zh4jnYCrKiYKgUmj_vY5PaHQyVnuQ7CTBnVi5MHrhx3AUKFm-V8SPOBQGuOCXmwtmbP4TZzLXKUKM6tLTsA3QGP_fSGJ7SzObQCoaz3qQmQh4a4bbZrdAPys5ZVX9bh7jE9GDHeSZ3DpRw48hsJ8i8cErafL8U037JAhDW9lDiHqVt4OqGk7vISQHx8LZHb",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-glow-31718-large.mp4"
  }
];

export default function ShowcaseSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cameraSpaceRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const modalRef = useRef<HTMLDivElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [portfolioType, setPortfolioType] = useState<"video" | "photo">("video");
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [activePhoto, setActivePhoto] = useState<string | null>(null);
  const modalPhotoRef = useRef<HTMLDivElement>(null);

  const togglePortfolioType = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setPortfolioType((prev) => (prev === "video" ? "photo" : "video"));
    }, 250);
    setTimeout(() => {
      setIsTransitioning(false);
    }, 500);
  };

  useGSAP(
    () => {
      // Setup initial hidden states for cards
      PROJECTS.forEach((_, index) => {
        const card = cardsRef.current[index];
        if (card) {
          gsap.set(card, { opacity: 0, scale: 0.85, y: 40 });
        }
      });

      // Main scrub timeline linked directly to scroll pinning range
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=350%",
          scrub: 1.5,
          pin: true,
          anticipatePin: 1
        }
      });

      // Camera Z-zoom part 1: Smooth sweep inward across the entire card reveal phase
      tl.to(cameraSpaceRef.current, {
        z: 320,
        rotateY: 15,
        rotateX: -8,
        ease: "none",
        duration: 3.0
      }, 0);

      // Fade out the center visceral portfolio title slowly as camera zooms in
      tl.to(".portfolio-title", {
        opacity: 0,
        scale: 0.9,
        duration: 0.6,
        ease: "power2.inOut"
      }, 0);

      // Staggered fades and reveals — spread across the full camera sweep
      PROJECTS.forEach((_, index) => {
        const card = cardsRef.current[index];
        if (card) {
          tl.to(card, {
            opacity: 1,
            scale: 1.0,
            y: 0,
            duration: 0.8,
            ease: "power3.out"
          }, 0.3 + index * 0.8);
        }
      });

      // Hold: cards stay fully visible for a beat (timeline 2.7 to 3.2 is a "dwell" zone)

      // Camera Z-zoom part 2: exit zoom, starts AFTER all cards fully visible
      tl.to(cameraSpaceRef.current, {
        z: 1200,
        rotateY: 25,
        rotateX: -12,
        ease: "power2.in",
        duration: 1.0
      }, 3.2);

      // Fade out at the very end
      tl.to(cameraSpaceRef.current, {
        opacity: 0,
        duration: 0.6,
        ease: "power2.inOut"
      }, 3.6);
    },
    { scope: containerRef }
  );

  // Opens fullscreen video modal reel
  const openVideo = (videoUrl: string) => {
    setActiveVideo(videoUrl);
    
    // Animate modal wrapper smoothly
    setTimeout(() => {
      if (modalRef.current) {
        gsap.fromTo(modalRef.current, 
          { opacity: 0, scale: 0.95, backdropFilter: "blur(0px)" },
          { opacity: 1, scale: 1.0, backdropFilter: "blur(24px)", duration: 0.8, ease: "power4.out" }
        );
      }
      if (modalVideoRef.current) {
        modalVideoRef.current.play();
      }
    }, 50);
  };

  // Closes fullscreen video modal reel
  const closeVideo = () => {
    if (modalRef.current) {
      gsap.to(modalRef.current, {
        opacity: 0,
        scale: 0.95,
        backdropFilter: "blur(0px)",
        duration: 0.6,
        ease: "power3.inOut",
        onComplete: () => {
          setActiveVideo(null);
        }
      });
    }
  };

  // Opens fullscreen photo lightbox
  const openPhoto = (imageUrl: string) => {
    setActivePhoto(imageUrl);
    
    // Animate modal wrapper smoothly
    setTimeout(() => {
      if (modalPhotoRef.current) {
        gsap.fromTo(modalPhotoRef.current, 
          { opacity: 0, scale: 0.95, backdropFilter: "blur(0px)" },
          { opacity: 1, scale: 1.0, backdropFilter: "blur(24px)", duration: 0.8, ease: "power4.out" }
        );
      }
    }, 50);
  };

  // Closes fullscreen photo lightbox
  const closePhoto = () => {
    if (modalPhotoRef.current) {
      gsap.to(modalPhotoRef.current, {
        opacity: 0,
        scale: 0.95,
        backdropFilter: "blur(0px)",
        duration: 0.6,
        ease: "power3.inOut",
        onComplete: () => {
          setActivePhoto(null);
        }
      });
    }
  };

  return (
    <>
      <section
        ref={containerRef}
        id="portfolio-3d-pin"
        className="relative min-h-screen bg-background border-t border-surface-container-highest/20"
      >
        {/* Right-middle arrow toggle button */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 z-[48] flex flex-col items-center gap-2 pointer-events-auto">
          <button
            onClick={togglePortfolioType}
            className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-primary-container/20 hover:border-primary-container flex items-center justify-center text-primary-container hover:text-black hover:bg-primary-container transition-all duration-300 glass-panel hover:scale-110 shadow-[0_0_15px_rgba(57,255,20,0.15)] hover:shadow-[0_0_20px_#39ff14] cursor-pointer group"
            title={portfolioType === "video" ? "Mudar para Fotos" : "Mudar para Vídeos"}
          >
            <span className="material-symbols-outlined text-xl md:text-2xl transition-transform duration-300 group-hover:translate-x-0.5">
              arrow_forward_ios
            </span>
          </button>
          <span className="font-label-mono text-[8px] md:text-[9px] uppercase tracking-widest text-primary-container bg-black/60 px-3 py-1.5 rounded-full border border-primary-container/20 shadow-md">
            {portfolioType === "video" ? "Cinema" : "Fotos"}
          </span>
        </div>

        {/* 3D viewport */}
        <div
          className={`viewport-3d w-full h-screen overflow-hidden flex items-center justify-center transition-all duration-500 ease-in-out ${
            isTransitioning ? "blur-md opacity-30 scale-[0.98]" : "blur-none opacity-100 scale-100"
          }`}
        >
          {/* Spatial Grid Background */}
          <div
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(57,255,20,0.03)_1px,transparent_1px)] bg-[size:40px_40px] opacity-80 z-0 pointer-events-none"
            style={{ transform: "translateZ(-500px) scale(2)" }}
          />

          {/* 3D camera container - pointer-events-none ensures only the cards intercept clicks */}
          <div
            ref={cameraSpaceRef}
            id="camera-space"
            className="w-full h-full relative flex items-center justify-center z-10 pointer-events-none"
            style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
          >
            {/* Title floating in depth */}
            <div
              className="portfolio-title absolute z-10 text-center pointer-events-none select-none max-w-2xl px-4 flex flex-col items-center"
              style={{ transform: "translateZ(0px)" }}
            >
              <div className="inline-block px-4 py-2 glass-panel rounded-lg mb-6">
                <span className="font-label-mono text-label-mono text-primary-container uppercase tracking-wider">
                  Portfólio Visceral
                </span>
              </div>
              <h2 className="font-headline-lg-mobile text-[36px] md:font-headline-lg md:text-headline-lg uppercase text-on-surface leading-none drop-shadow-[0_0_20px_rgba(18,20,20,0.9)] font-bold">
                Não geramos cliques.
                <br />
                <span className="text-primary-container">Criamos desejo.</span>
              </h2>
            </div>

            {/* Render dynamically positioned cards in Z-space */}
            {PROJECTS.map((project, index) => {
              // Extract 3D transforms
              const transform3D =
                index === 0
                  ? "translateZ(-350px) rotateY(15deg)"
                  : index === 1
                  ? "translateZ(-100px) rotateY(-12deg)"
                  : "translateZ(150px) rotateY(8deg)";

              // Mobile separated layout classes vs Desktop scattered classes
              const positionClasses =
                index === 0
                  ? "left-[7%] top-[10%] md:left-[4%] md:top-[10%]"
                  : index === 1
                  ? "left-[7%] top-[40%] md:left-auto md:right-[4%] md:top-[18%]"
                  : "left-[7%] top-[70%] md:left-[50%] md:top-auto md:bottom-[8%] md:ml-[-19vw]";

              return (
                <div
                  key={project.id}
                  ref={(el) => {
                    cardsRef.current[index] = el;
                  }}
                  onClick={() => {
                    if (portfolioType === "video") {
                      openVideo(project.videoUrl);
                    } else {
                      openPhoto(project.imageUrl);
                    }
                  }}
                  className={`portfolio-card absolute w-[85vw] md:w-[38vw] aspect-[1.8/1] glass-panel rounded-3xl overflow-hidden cursor-pointer interactive-hover hover:z-50 pointer-events-auto ${positionClasses}`}
                  style={{ transform: transform3D, transformStyle: "preserve-3d" }}
                >
                  <div className="absolute inset-0 bg-cover bg-center opacity-60 teaser-loop rounded-3xl transition-transform duration-700 hover:scale-105">
                    <Image
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 85vw, 38vw"
                      className="object-cover"
                      src={project.imageUrl}
                    />
                  </div>
                  <div className="absolute inset-0 scrim-bottom rounded-3xl" />
                  <div className="absolute bottom-0 left-0 p-6 w-full flex justify-between items-end z-20">
                    <div>
                      <h3 className="font-headline-lg-mobile text-[22px] text-on-surface uppercase mb-1 font-bold">
                        {project.title}
                      </h3>
                      <div className="flex gap-2">
                        <span className="font-label-mono text-[10px] text-primary-container px-3 py-1 glass-panel rounded-full">
                          {project.category}
                        </span>
                        <span className="font-label-mono text-[10px] text-on-surface-variant px-3 py-1 glass-panel rounded-full">
                          {project.subcategory}
                        </span>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center glass-panel hover:bg-primary-container hover:text-surface transition-colors duration-300">
                      <span className="material-symbols-outlined text-[20px] fill-current">
                        {portfolioType === "video" ? "play_arrow" : "photo_camera"}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Glowing Brand Mark spinning in background depth */}
            <div className="absolute w-48 h-48 opacity-30 pointer-events-none select-none z-0 animate-spin-slow">
              <img
                alt="ALT Logo Mark"
                className="w-full h-full object-contain filter drop-shadow-[0_0_20px_#39ff14]"
                src="/logo.png"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Modern High-Fidelity Video Modaler Overlay */}
      {activeVideo && (
        <div
          ref={modalRef}
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-8"
        >
          {/* Close button */}
          <button
            onClick={closeVideo}
            className="absolute top-6 right-6 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:text-primary-container hover:border-primary-container transition-colors glass-panel interactive-hover z-[110]"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>

          {/* Widescreen aspect box */}
          <div className="w-full max-w-5xl aspect-video rounded-3xl overflow-hidden glass-panel relative">
            <video
              ref={modalVideoRef}
              controls
              playsInline
              className="w-full h-full object-cover"
              src={activeVideo}
            />
            {/* Matte Onyx backdrop border design */}
            <div className="absolute inset-0 border border-white/10 pointer-events-none rounded-3xl" />
          </div>
        </div>
      )}

      {/* Modern High-Fidelity Photo Lightbox Overlay */}
      {activePhoto && (
        <div
          ref={modalPhotoRef}
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-8"
        >
          {/* Close button */}
          <button
            onClick={closePhoto}
            className="absolute top-6 right-6 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:text-primary-container hover:border-primary-container transition-colors glass-panel interactive-hover z-[110]"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>

          {/* Lightbox aspect box */}
          <div className="w-full max-w-4xl aspect-[1.8/1] rounded-3xl overflow-hidden glass-panel relative">
            <Image
              fill
              className="object-cover"
              src={activePhoto}
              alt="Imagens de Portfólio ALT"
            />
            {/* Matte Onyx backdrop border design */}
            <div className="absolute inset-0 border border-white/10 pointer-events-none rounded-3xl" />
          </div>
        </div>
      )}
    </>
  );
}
