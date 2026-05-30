"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface StudyData {
  id: string;
  name: string;
  icon: string;
  title: string;
  source: string;
  description: string;
  commonVal: number;
  altVal: number;
  unit: string;
  commonLabel: string;
  altLabel: string;
  liftText: string;
}

const STUDIES: StudyData[] = [
  {
    id: "recall",
    name: "Retenção",
    icon: "psychology",
    title: "Lembrança de Marca",
    source: "Estudo Insivia & Forbes",
    description: "Espectadores retêm 95% da mensagem transmitida via vídeo, contra apenas 10% quando lêem o mesmo conteúdo em formato de texto.",
    commonVal: 10,
    altVal: 95,
    unit: "%",
    commonLabel: "Texto/Estático",
    altLabel: "Vídeo Narrativo ALT",
    liftText: "9.5x mais retenção"
  },
  {
    id: "conversion",
    name: "Conversão",
    icon: "ads_click",
    title: "Taxa de Conversão",
    source: "Estudo Eyeview Digital",
    description: "A inclusão de um vídeo estratégico e cinemático na landing page principal aumenta a conversão de leads em até 80%.",
    commonVal: 2.5,
    altVal: 12.0,
    unit: "%",
    commonLabel: "Página Comum",
    altLabel: "Landing Page ALT",
    liftText: "4.8x mais conversões"
  },
  {
    id: "engagement",
    name: "Engajamento",
    icon: "rocket_launch",
    title: "Engajamento Social",
    source: "Estudo WordStream",
    description: "Vídeos estratégicos geram 1200% mais compartilhamentos e engajamento em redes sociais do que imagens e textos estáticos combinados.",
    commonVal: 1.2,
    altVal: 14.4,
    unit: "%",
    commonLabel: "Feed Comum",
    altLabel: "Feed Disruptivo ALT",
    liftText: "12x mais engajamento"
  },
  {
    id: "intent",
    name: "Desejo",
    icon: "favorite",
    title: "Intenção de Compra",
    source: "Estudo Unruly & Forbes",
    description: "Um posicionamento audiovisual estratégico de alto nível aumenta a intenção de compra em 97% e a associação de marca em 139%.",
    commonVal: 35,
    altVal: 69,
    unit: "%",
    commonLabel: "Branding Genérico",
    altLabel: "Cinema + Estratégia ALT",
    liftText: "+97% intenção de compra"
  }
];

export default function StrategySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState<string>("recall");
  const [isAltMode, setIsAltMode] = useState<boolean>(true);
  const [monthlyRevenue, setMonthlyRevenue] = useState<number>(50000);

  useGSAP(
    () => {
      // Animate insight reveals on scroll
      gsap.from(".strategy-item", {
        opacity: 0,
        x: -40,
        duration: 1.2,
        stagger: 0.25,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".strategy-item",
          start: "top 85%",
        },
      });

      // Animate the interactive dashboard on scroll
      gsap.from(dashboardRef.current, {
        opacity: 0,
        scale: 0.95,
        y: 50,
        duration: 1.5,
        ease: "power4.out",
        scrollTrigger: {
          trigger: dashboardRef.current,
          start: "top 80%",
        },
      });
    },
    { scope: containerRef }
  );

  const selectedStudy = STUDIES.find((s) => s.id === activeTab) || STUDIES[0];

  // Calculate projected growth (approx 2.2x strategic impact multiplier over common baseline)
  const projectedRevenue = monthlyRevenue * 2.2;
  const incrementalRevenue = projectedRevenue - monthlyRevenue;

  // Format currency in BRL
  const formatBRL = (val: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <section
      ref={containerRef}
      id="strategy-section"
      className="py-section-gap bg-surface-container-lowest px-margin-mobile md:px-margin-desktop overflow-hidden"
    >
      <div className="max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Strategy Left Copy */}
          <div className="lg:col-span-5 space-y-12 pr-0 lg:pr-6">
            <div>
              <h2 className="font-headline-lg-mobile text-[32px] md:text-[48px] uppercase mb-4 font-bold text-on-surface leading-tight">
                A Dualidade do Caos
              </h2>
              <p className="font-body-md md:font-body-lg text-on-surface-variant">
                O mercado digital está saturado de ruído. Nós cortamos através do caos operando na intersecção brutal entre estética impecável e conversão fria e calculada.
              </p>
            </div>
            
            <div className="space-y-8">
              {/* Insight 1 */}
              <div className="strategy-item border-l-2 border-surface-container-highest pl-6 hover:border-primary-container transition-colors duration-300 group">
                <div className="flex items-center gap-4 mb-2">
                  <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary-container transition-colors">
                    monitoring
                  </span>
                  <h4 className="font-headline-lg-mobile text-[20px] font-bold text-on-surface">
                    Vídeo sem estratégia é só vaidade.
                  </h4>
                </div>
                <p className="font-body-md text-on-surface-variant opacity-80">
                  Métricas de vaidade não pagam as contas. Desenhamos funis cinematográficos onde cada frame é otimizado para reter e converter.
                </p>
              </div>

              {/* Insight 2 */}
              <div className="strategy-item border-l-2 border-surface-container-highest pl-6 hover:border-primary-container transition-colors duration-300 group">
                <div className="flex items-center gap-4 mb-2">
                  <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary-container transition-colors">
                    movie_edit
                  </span>
                  <h4 className="font-headline-lg-mobile text-[20px] font-bold text-on-surface">
                    Estratégia sem vídeo é invisível.
                  </h4>
                </div>
                <p className="font-body-md text-on-surface-variant opacity-80">
                  A melhor copy do mundo morre se ninguém parar para ler. O impacto visual visceral é o gancho necessário para injetar sua mensagem.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Strategic Impact Dashboard */}
          <div className="lg:col-span-7">
            <div
              ref={dashboardRef}
              className="relative w-full glass-panel p-6 md:p-8 flex flex-col justify-between overflow-hidden rounded-3xl min-h-[580px] border border-white/10"
            >
              {/* Vibrant neon background grids */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-container/5 via-transparent to-transparent pointer-events-none" />
              <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary-container/5 blur-[80px] rounded-full pointer-events-none" />

              {/* Top Bar: Title and Tabs */}
              <div className="z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      isAltMode ? "bg-primary-container animate-pulse shadow-[0_0_10px_#39ff14]" : "bg-zinc-500"
                    }`}
                  />
                  <span className="font-label-mono text-xs uppercase tracking-widest text-primary-container font-semibold">
                    {isAltMode ? "System.Status: Active (ALT)" : "System.Status: Idle (Comum)"}
                  </span>
                </div>

                {/* Glass capsule study selector */}
                <div className="flex bg-black/40 p-1 rounded-full border border-white/5 overflow-x-auto scrollbar-none gap-1 max-w-full">
                  {STUDIES.map((study) => (
                    <button
                      key={study.id}
                      onClick={() => setActiveTab(study.id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-label-mono text-[10px] uppercase tracking-wider transition-all duration-300 whitespace-nowrap ${
                        activeTab === study.id
                          ? "bg-primary-container text-black font-bold shadow-[0_0_15px_rgba(57,255,20,0.5)]"
                          : "text-on-surface-variant hover:text-white hover:bg-white/5"
                      }`}
                    >
                      <span className="material-symbols-outlined text-[14px]">
                        {study.icon}
                      </span>
                      {study.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Main Content Area */}
              <div className="z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center flex-1">
                {/* Visual SVG Metric Chart (md:col-span-5) */}
                <div className="md:col-span-5 flex flex-col items-center justify-center bg-black/25 rounded-2xl p-6 border border-white/5 h-full min-h-[220px]">
                  <div className="flex justify-around items-end w-full h-[140px] relative gap-4">
                    {/* Common Bar */}
                    <div className="flex flex-col items-center w-full">
                      <div
                        className="w-8 md:w-10 bg-zinc-700/60 rounded-t-lg transition-all duration-700 ease-out relative"
                        style={{
                          height: `${Math.max(10, selectedStudy.commonVal)}%`,
                        }}
                      >
                        <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-label-mono text-zinc-400">
                          {selectedStudy.commonVal}
                          {selectedStudy.unit}
                        </span>
                      </div>
                      <span className="text-[9px] font-label-mono uppercase tracking-wider text-zinc-500 mt-2 text-center truncate w-full">
                        {selectedStudy.commonLabel}
                      </span>
                    </div>

                    {/* ALT Premium Bar */}
                    <div className="flex flex-col items-center w-full">
                      <div
                        className={`w-8 md:w-10 rounded-t-lg transition-all duration-700 ease-out relative ${
                          isAltMode
                            ? "bg-gradient-to-t from-emerald-500 to-primary-container shadow-[0_0_20px_rgba(57,255,20,0.6)]"
                            : "bg-zinc-600/40"
                        }`}
                        style={{
                          height: `${isAltMode ? selectedStudy.altVal : selectedStudy.commonVal}%`,
                        }}
                      >
                        <span
                          className={`absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold font-label-mono ${
                            isAltMode ? "text-primary-container drop-shadow-[0_0_6px_#39ff14]" : "text-zinc-400"
                          }`}
                        >
                          {isAltMode ? selectedStudy.altVal : selectedStudy.commonVal}
                          {selectedStudy.unit}
                        </span>
                      </div>
                      <span
                        className={`text-[9px] font-label-mono uppercase tracking-wider mt-2 text-center truncate w-full transition-colors duration-300 ${
                          isAltMode ? "text-primary-container font-semibold" : "text-zinc-500"
                        }`}
                      >
                        {selectedStudy.altLabel}
                      </span>
                    </div>
                  </div>

                  {/* Lift highlight badge */}
                  <div
                    className={`mt-6 px-4 py-1.5 rounded-full border text-[10px] font-label-mono uppercase tracking-wider transition-all duration-500 ${
                      isAltMode
                        ? "bg-primary-container/10 border-primary-container/30 text-primary-container shadow-[0_0_10px_rgba(57,255,20,0.15)] animate-pulse"
                        : "bg-zinc-800/40 border-zinc-700/30 text-zinc-500"
                    }`}
                  >
                    {isAltMode ? selectedStudy.liftText : "Sem impacto extra"}
                  </div>
                </div>

                {/* Text Insights & Description (md:col-span-7) */}
                <div className="md:col-span-7 space-y-4">
                  <div>
                    <span className="text-[10px] font-label-mono uppercase tracking-widest text-primary-container">
                      {selectedStudy.source}
                    </span>
                    <h3 className="text-xl font-bold text-on-surface uppercase mt-1">
                      {selectedStudy.title}
                    </h3>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {selectedStudy.description}
                  </p>

                  <div className="pt-2 flex gap-4">
                    <div className="glass-panel px-4 py-3 rounded-xl border border-white/5">
                      <div className="text-[9px] font-label-mono text-zinc-400 uppercase">
                        Conversão Geral
                      </div>
                      <div className="text-lg font-bold text-on-surface">
                        {isAltMode ? "Alta Performance" : "Limitada"}
                      </div>
                    </div>
                    <div className="glass-panel px-4 py-3 rounded-xl border border-white/5">
                      <div className="text-[9px] font-label-mono text-zinc-400 uppercase">
                        Retorno de Audiência
                      </div>
                      <div className="text-lg font-bold text-primary-container">
                        {isAltMode ? "Exponencial" : "Estável"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Interactive ROI Estimator Widget */}
              <div className="z-10 mt-8 pt-6 border-t border-white/10 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1 space-y-1">
                    <label className="text-[10px] font-label-mono uppercase tracking-widest text-zinc-400 flex justify-between">
                      <span>Faturamento Mensal Atual</span>
                      <span className="text-on-surface font-semibold">{formatBRL(monthlyRevenue)}</span>
                    </label>
                    <input
                      type="range"
                      min="10000"
                      max="500000"
                      step="10000"
                      value={monthlyRevenue}
                      onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
                      className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-primary-container"
                    />
                  </div>

                  {/* Mode Selector Toggle */}
                  <div className="flex items-center gap-2 bg-black/40 p-1 rounded-xl border border-white/5 self-start sm:self-center">
                    <button
                      onClick={() => setIsAltMode(false)}
                      className={`px-3 py-1.5 rounded-lg text-[9px] font-label-mono uppercase tracking-wider transition-all duration-300 ${
                        !isAltMode
                          ? "bg-zinc-800 text-zinc-200"
                          : "text-zinc-500 hover:text-zinc-300"
                      }`}
                    >
                      Comum
                    </button>
                    <button
                      onClick={() => setIsAltMode(true)}
                      className={`px-3 py-1.5 rounded-lg text-[9px] font-label-mono uppercase tracking-wider transition-all duration-300 ${
                        isAltMode
                          ? "bg-primary-container text-black font-bold shadow-[0_0_10px_rgba(57,255,20,0.4)]"
                          : "text-zinc-500 hover:text-primary-container"
                      }`}
                    >
                      Estratégia ALT
                    </button>
                  </div>
                </div>

                {/* Projected Return Display */}
                <div
                  className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl border transition-all duration-500 ${
                    isAltMode
                      ? "bg-primary-container/5 border-primary-container/20 shadow-[0_0_20px_rgba(57,255,20,0.05)]"
                      : "bg-zinc-900/40 border-zinc-800/40"
                  }`}
                >
                  <div>
                    <span className="text-[9px] font-label-mono text-zinc-400 uppercase tracking-widest">
                      Faturamento Projetado (Estudos Reais)
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`text-2xl font-bold transition-all duration-500 ${
                          isAltMode
                            ? "text-primary-container drop-shadow-[0_0_10px_rgba(57,255,20,0.5)]"
                            : "text-on-surface"
                        }`}
                      >
                        {formatBRL(isAltMode ? projectedRevenue : monthlyRevenue)}
                      </span>
                      {isAltMode && (
                        <span className="text-xs text-primary-container/80 font-label-mono">
                          (2.2x ROI)
                        </span>
                      )}
                    </div>
                  </div>

                  {isAltMode && (
                    <div className="mt-2 sm:mt-0 text-left sm:text-right">
                      <span className="text-[9px] font-label-mono text-primary-container/60 uppercase tracking-widest block">
                        Crescimento Incremental Mensal
                      </span>
                      <span className="text-lg font-bold text-primary-container drop-shadow-[0_0_6px_#39ff14]">
                        +{formatBRL(incrementalRevenue)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
