# Governança de Código & Animações (.tsx) - Agência ALT

---

## 📁 Regra Arquitetural Absoluta (Notion Sync ID: ALT-GOV-001)

### Regra de Animação (.tsx)
Todo o ciclo de vida do scroll da aplicação deve ser interceptado pelo hook do Lenis. Nenhuma animação deve usar efeitos nativos de CSS ou propriedades manipuladas fora do ciclo de renderização do React. O gerenciamento de estados de movimento, gatilhos de rolagem e efeitos tridimensionais deve ser orquestradas exclusivamente pelo GSAP + ScrollTrigger, agindo de forma síncrona dentro de hooks como `useLayoutEffect` ou `useGSAP`.

---

## 🎥 FASE 02: O Hero Cinematográfico em .tsx (Abertura com Tensão)
- **Abertura em Lock:** As letterbox widescreen bars (`#cinematic-bar-top`, `#cinematic-bar-bottom`) iniciam ocupando `50vh` cada no estado inicial do React.
- **Tensão de 1.5s:** Apenas o vídeo de fundo JSX roda por `1.5s` sob uma vinheta pesada (`opacity: 0.95`).
- **Abertura do Shutter:** Transiciona as bars para a proporção `6vh` em `1.8s` com `power4.inOut`.
- **Revelação em Máscara:** Headline revelada por máscaras de recorte (`.mask-reveal-wrap`) via `useRef`, surgindo com efeito squash and stretch de escala.
- **Scroll Indicator:** Discreto indicador que desaparece gradualmente à medida que o scroll atinge `50px`.

---

## 👁️ FASE 03: Scroll Pinned & Câmera Digital (React Refs)
- **Pin Scroll:** Ativação de `pin: true` nos triggers com pins em contêineres gerenciados por `useRef`.
- **Timing (Stagger):** Intervalo uniforme de exatos `0.2s` entre cada elemento de stagger na viewport do React.
- **Easing e Câmera:** Curva de aceleração estritamente fixada em `ease: "power3.out"`. O movimento em Z (`translateZ` progressivo) e orbitante XY (`rotateY` / `rotateX`) emula lentes físicas reais com paralaxe tridimensional.

---

## 📱 FASE 04: Otimização Mobile & Garbage Collector
- **Garbage Collector:** A instância do Lenis deve destruir e limpar todos os listeners de scroll quando os componentes reativos forem desmontados (`useGSAP` auto-revert ou retorno de `useEffect` com `lenis.destroy()`).
- **Touch Normalization:** Utilização de `ScrollTrigger.normalizeScroll(true)` para unificar o scroll em threads de hardware e afastar jitters em navegadores mobile.

---

## ⏳ FASE 05: A Regra do Ritmo Lento (Direção de Arte)
- **Ritmo Intencional:** Duração mínima de `0.8s` até `1.4s` para entradas textuais e revelação de blocos para gerar peso e luxo cinematográfico.
- **Easings Válidos:** Exclusivamente `power3.out`, `power4.out` ou `expo.out`. Proibido o uso de `linear` ou `simple`.
