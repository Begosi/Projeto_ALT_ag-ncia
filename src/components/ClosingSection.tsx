"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

export default function ClosingSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".closing-reveal", {
        opacity: 0,
        y: 40,
        duration: 1.3,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="closing-section"
      className="py-section-gap bg-background px-margin-mobile md:px-margin-desktop border-t border-surface-container-highest flex flex-col items-center text-center relative overflow-hidden"
    >
      {/* Atmospheric glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-container/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="relative z-10 max-w-3xl w-full">
        <div className="flex justify-center mb-8 animate-flicker closing-reveal relative w-24 h-24 mx-auto">
          <Image
            alt="ALT Logo"
            fill
            className="object-contain drop-shadow-[0_0_20px_rgba(57,255,20,0.6)]"
            src="/logo.png"
          />
        </div>
        
        <h3 className="font-headline-lg-mobile text-[28px] md:text-[40px] text-on-surface uppercase mb-6 font-bold closing-reveal">
          Chega de amadorismo. Sua marca merece o topo.
        </h3>
        
        <p className="font-body-md md:font-body-lg text-on-surface-variant mb-12 closing-reveal">
          Não atendemos todo mundo. Operamos como uma boutique focada em resultados extremos. Restam poucas vagas para este trimestre. Aplique agora.
        </p>

        {/* Form */}
        <form className="closing-reveal space-y-8 text-left max-w-lg mx-auto w-full glass-panel p-10 rounded-3xl">
          <div className="flex flex-col">
            <label
              className="font-label-mono text-[10px] text-on-surface-variant mb-2 uppercase tracking-wider"
              htmlFor="nome"
            >
              Nome do Tomador de Decisão
            </label>
            <input
              className="bg-transparent border-0 border-b-2 border-surface-container-highest text-on-surface font-body-lg py-2 focus:ring-0 input-neon transition-colors"
              id="nome"
              placeholder="Seu nome completo"
              type="text"
            />
          </div>

          <div className="flex flex-col">
            <label
              className="font-label-mono text-[10px] text-on-surface-variant mb-2 uppercase tracking-wider"
              htmlFor="empresa"
            >
              Marca / Empresa
            </label>
            <input
              className="bg-transparent border-0 border-b-2 border-surface-container-highest text-on-surface font-body-lg py-2 focus:ring-0 input-neon transition-colors"
              id="empresa"
              placeholder="URL ou Nome"
              type="text"
            />
          </div>

          <div className="flex flex-col">
            <label
              className="font-label-mono text-[10px] text-on-surface-variant mb-2 uppercase tracking-wider"
              htmlFor="whatsapp"
            >
              WhatsApp Direto
            </label>
            <input
              className="bg-transparent border-0 border-b-2 border-surface-container-highest text-on-surface font-body-lg py-2 focus:ring-0 input-neon transition-colors"
              id="whatsapp"
              placeholder="+55 (00) 00000-0000"
              type="tel"
            />
          </div>

          <a
            href="https://wa.me/5571988816758"
            target="_blank"
            rel="noopener noreferrer"
            className="neon-btn-hcode w-full flex justify-center items-center gap-4 mt-8 select-none text-center"
          >
            Contate-nos
            <span className="material-symbols-outlined font-black">arrow_forward</span>
          </a>
        </form>
      </div>
    </section>
  );
}
