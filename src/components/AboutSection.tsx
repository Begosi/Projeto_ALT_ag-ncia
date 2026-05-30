"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          end: "bottom bottom",
        },
      });

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
      );

      cardsRef.current.forEach((card, index) => {
        if (card) {
          tl.fromTo(
            card,
            { opacity: 0, y: 100, rotateX: 15 },
            {
              opacity: 1,
              y: 0,
              rotateX: 0,
              duration: 1.2,
              ease: "power3.out",
            },
            "-=0.6"
          );
        }
      });
    },
    { scope: containerRef }
  );

  const founders = [
    {
      name: "Gabriel Franca",
      role: "Fotografia, Audiovisual & Mídias",
      description:
        "Especialista em capturar a essência e traduzir visões em obras cinematográficas impecáveis. Gabriel orquestra o visual e as lentes da ALT.",
      image: "/founder1.png",
    },
    {
      name: "André Cruz",
      role: "Engenharia, Dados & Marketing",
      description:
        "Estrategista analítico e programador de ponta. André transforma caos em sistemas performáticos que convertem e escalam.",
      image: "/founder2.jpg",
    },
  ];

  return (
    <section
      ref={containerRef}
      id="about-section"
      className="relative py-32 bg-surface-container-lowest overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(57,255,20,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 flex flex-col items-center">
        <h2
          ref={titleRef}
          className="font-headline-lg-mobile text-[40px] md:font-display-lg md:text-[80px] uppercase text-on-surface mb-20 text-center font-bold tracking-tighter"
        >
          Quem <span className="text-primary-container">Somos</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-5xl">
          {founders.map((founder, index) => (
            <div
              key={index}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="glass-panel p-8 rounded-3xl flex flex-col items-center text-center relative overflow-hidden group interactive-hover"
            >
              {/* Subtle hover glow */}
              <div className="absolute inset-0 bg-primary-container/0 group-hover:bg-primary-container/5 transition-colors duration-500 z-0" />
              
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden relative mb-8 border-2 border-surface-container-highest shadow-[0_0_30px_rgba(57,255,20,0.1)] group-hover:shadow-[0_0_50px_rgba(57,255,20,0.3)] transition-all duration-500 z-10">
                <Image
                  src={founder.image}
                  alt={founder.name}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>

              <h3 className="font-headline-md text-2xl md:text-3xl uppercase text-on-surface mb-2 z-10 font-bold tracking-tight">
                {founder.name}
              </h3>
              <p className="font-label-mono text-sm text-primary-container mb-6 z-10 uppercase tracking-widest">
                {founder.role}
              </p>
              <p className="font-body-md text-on-surface-variant max-w-sm z-10 leading-relaxed">
                {founder.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center max-w-2xl px-6">
          <p className="font-body-lg text-on-surface/80 leading-relaxed italic border-l-4 border-primary-container pl-6 text-left">
            "Apesar das especialidades, na Agência ALT atuamos em absoluta sintonia em <strong>todas as frentes do projeto</strong>. A nossa força está exatamente na união entre a criatividade audiovisual e a precisão analítica."
          </p>
        </div>
      </div>
    </section>
  );
}
