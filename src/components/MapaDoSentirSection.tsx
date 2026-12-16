"use client";

import { useState } from "react";
import { ArrowDownRight, Feather } from "lucide-react";
import { EMPATHY_POINTS, EmpathyPoint } from "@/data/siteData";

export default function MapaDoSentirSection({
  onCarryTopic,
}: {
  onCarryTopic: (topicTitle: string) => void;
}) {
  const [activeKey, setActiveKey] = useState<EmpathyPoint["id"]>("pensamentos");
  const data = EMPATHY_POINTS[activeKey];

  const handleCarry = () => {
    onCarryTopic(data.title);
    const target = document.getElementById("agendar");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="mapa-do-sentir"
      className="py-18 sm:py-22 md:py-28 px-5 sm:px-8 md:px-12 bg-[#F3EDE2]/80 dark:bg-[#171D18] border-y border-[#1D221E]/10 dark:border-[#F3EFEA]/10"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-12 reveal-up">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-wine dark:text-wineBright font-semibold mb-3">
              <Feather className="w-4 h-4" />
              02 — Mapa do Sentir
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#1D221E] dark:text-[#F3EFEA] font-normal leading-tight">
              O que está pedindo escuta hoje?
            </h2>
            <p className="text-[#575E55] dark:text-[#B4BDB2] text-[15px] sm:text-base mt-3 font-normal">
              Toque em um dos pontos ilustrados para abrir uma reflexão acolhedora e levar o tema diretamente para o agendamento da sua sessão.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Left 7 Cols: Continuous-Line Botanical Brain SVG + Mobile Tap Pills */}
          <div className="lg:col-span-7">
            <div className="relative rounded-[28px] sm:rounded-[34px] bg-[#FBF7F0] dark:bg-[#101411] border border-[#1D221E]/10 dark:border-[#F3EFEA]/12 p-4 sm:p-8 shadow-2xl overflow-hidden select-none">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#575E55] dark:text-[#B4BDB2] mb-2">
                <span className="font-serif italic text-sm sm:text-base text-[#1D221E] dark:text-[#F3EFEA]">
                  Um olhar sensível sobre o que você sente
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-[11px] font-medium border ${
                    data.accent === "olive"
                      ? "bg-olive/20 text-oliveDark dark:text-oliveBright border-olive/35"
                      : "bg-wine/20 text-wine dark:text-wineBright border-wine/35"
                  }`}
                >
                  {data.title}
                </span>
              </div>

              <div className="w-full max-w-[560px] mx-auto my-2">
                <svg
                  viewBox="0 0 640 460"
                  role="img"
                  aria-label="Ilustração orgânica interativa com cinco vivências emocionais"
                  className="w-full h-auto overflow-visible"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <filter id="watercolorBlur" x="-25%" y="-25%" width="150%" height="150%">
                      <feGaussianBlur stdDeviation="20" />
                    </filter>
                    <radialGradient id="washWine" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#8F3B40" stopOpacity="0.68" />
                      <stop offset="65%" stopColor="#67282c" stopOpacity="0.30" />
                      <stop offset="100%" stopColor="#67282c" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="washOlive" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#99AD75" stopOpacity="0.58" />
                      <stop offset="70%" stopColor="#7b8d5b" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#7b8d5b" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <circle
                    cx="155"
                    cy="195"
                    r="85"
                    fill="url(#washWine)"
                    filter="url(#watercolorBlur)"
                    className={`watercolor-blob ${activeKey === "pensamentos" ? "is-active opacity-95" : "opacity-35"}`}
                  />
                  <circle
                    cx="315"
                    cy="115"
                    r="85"
                    fill="url(#washOlive)"
                    filter="url(#watercolorBlur)"
                    className={`watercolor-blob ${activeKey === "emocoes" ? "is-active opacity-95" : "opacity-35"}`}
                  />
                  <circle
                    cx="465"
                    cy="200"
                    r="85"
                    fill="url(#washWine)"
                    filter="url(#watercolorBlur)"
                    className={`watercolor-blob ${activeKey === "vinculos" ? "is-active opacity-95" : "opacity-35"}`}
                  />
                  <circle
                    cx="275"
                    cy="252"
                    r="85"
                    fill="url(#washOlive)"
                    filter="url(#watercolorBlur)"
                    className={`watercolor-blob ${activeKey === "cansaco" ? "is-active opacity-95" : "opacity-35"}`}
                  />
                  <circle
                    cx="370"
                    cy="348"
                    r="80"
                    fill="url(#washWine)"
                    filter="url(#watercolorBlur)"
                    className={`watercolor-blob ${activeKey === "reencontro" ? "is-active opacity-95" : "opacity-35"}`}
                  />

                  <path
                    d="M180 294 C120 288, 92 240, 102 186 C112 130, 166 84, 244 76 C322 68, 410 86, 466 136 C518 184, 526 256, 484 298 C456 326, 406 332, 368 324 C356 356, 330 396, 306 414 L284 406 C298 376, 308 346, 312 318 C268 322, 220 314, 180 294 Z"
                    className="stroke-[#1D221E]/55 dark:stroke-[#F3EFEA]/55"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  <g className="stroke-[#1D221E]/25 dark:stroke-[#F3EFEA]/22" strokeWidth="1.6" strokeLinecap="round">
                    <path d="M148 166 C172 148, 204 158, 216 184 C228 208, 208 236, 182 234" />
                    <path d="M224 120 C252 100, 296 106, 314 134 C330 158, 306 186, 278 182" />
                    <path d="M342 116 C378 108, 418 128, 428 160 C438 190, 408 216, 380 208" />
                    <path d="M236 240 C264 220, 312 222, 336 248 C356 270, 338 298, 306 294" />
                    <path d="M386 236 C418 230, 454 248, 456 276 C458 300, 426 316, 398 306" />
                    <path d="M304 318 C302 274, 306 220, 310 160" stroke="#7b8d5b" strokeWidth="2" opacity="0.85" />
                    <path
                      d="M306 228 C282 216, 268 198, 276 186 C288 184, 302 200, 306 228 Z"
                      fill="rgba(123, 141, 91, 0.28)"
                      stroke="#7b8d5b"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M308 194 C332 180, 348 164, 342 152 C330 150, 314 166, 308 194 Z"
                      fill="rgba(143, 59, 64, 0.34)"
                      stroke="#8F3B40"
                      strokeWidth="1.5"
                    />
                  </g>

                  {/* Node 1: Pensamentos */}
                  <g
                    onClick={() => setActiveKey("pensamentos")}
                    className="organic-node-group"
                    role="button"
                    tabIndex={0}
                    aria-label="Quando a mente não encontra descanso"
                    onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setActiveKey("pensamentos")}
                  >
                    <circle cx="155" cy="195" r="28" fill="transparent" />
                    {activeKey === "pensamentos" && (
                      <circle cx="155" cy="195" r="8" fill="none" stroke="#8F3B40" strokeWidth="1.8" className="warm-ripple" />
                    )}
                    <circle cx="155" cy="195" r="8.5" fill="#67282c" stroke="#F3EFEA" strokeWidth="2.4" />
                    <rect
                      x="8"
                      y="142"
                      width="294"
                      height="34"
                      rx="17"
                      className="fill-[#FBF7F0]/95 dark:fill-[#171D18]/95 stroke-[#1D221E]/20 dark:stroke-[#F3EFEA]/25"
                      strokeWidth="1.2"
                    />
                    <text
                      x="155"
                      y="164"
                      textAnchor="middle"
                      className="fill-[#1D221E] dark:fill-[#F3EFEA] text-[15px] font-medium"
                    >
                      Quando a mente não encontra descanso
                    </text>
                  </g>

                  {/* Node 2: Emoções */}
                  <g
                    onClick={() => setActiveKey("emocoes")}
                    className="organic-node-group"
                    role="button"
                    tabIndex={0}
                    aria-label="Emoções à flor da pele"
                    onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setActiveKey("emocoes")}
                  >
                    <circle cx="315" cy="115" r="28" fill="transparent" />
                    {activeKey === "emocoes" && (
                      <circle cx="315" cy="115" r="8" fill="none" stroke="#99AD75" strokeWidth="1.8" className="warm-ripple" />
                    )}
                    <circle cx="315" cy="115" r="8.5" fill="#7b8d5b" stroke="#F3EFEA" strokeWidth="2.4" />
                    <rect
                      x="208"
                      y="62"
                      width="214"
                      height="34"
                      rx="17"
                      className="fill-[#FBF7F0]/95 dark:fill-[#171D18]/95 stroke-[#1D221E]/20 dark:stroke-[#F3EFEA]/25"
                      strokeWidth="1.2"
                    />
                    <text
                      x="315"
                      y="84"
                      textAnchor="middle"
                      className="fill-[#1D221E] dark:fill-[#F3EFEA] text-[15px] font-medium"
                    >
                      Emoções à flor da pele
                    </text>
                  </g>

                  {/* Node 3: Vínculos */}
                  <g
                    onClick={() => setActiveKey("vinculos")}
                    className="organic-node-group"
                    role="button"
                    tabIndex={0}
                    aria-label="Vínculos, limites e solidão"
                    onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setActiveKey("vinculos")}
                  >
                    <circle cx="465" cy="200" r="28" fill="transparent" />
                    {activeKey === "vinculos" && (
                      <circle cx="465" cy="200" r="8" fill="none" stroke="#8F3B40" strokeWidth="1.8" className="warm-ripple" />
                    )}
                    <circle cx="465" cy="200" r="8.5" fill="#67282c" stroke="#F3EFEA" strokeWidth="2.4" />
                    <rect
                      x="348"
                      y="147"
                      width="234"
                      height="34"
                      rx="17"
                      className="fill-[#FBF7F0]/95 dark:fill-[#171D18]/95 stroke-[#1D221E]/20 dark:stroke-[#F3EFEA]/25"
                      strokeWidth="1.2"
                    />
                    <text
                      x="465"
                      y="169"
                      textAnchor="middle"
                      className="fill-[#1D221E] dark:fill-[#F3EFEA] text-[15px] font-medium"
                    >
                      Vínculos, limites e solidão
                    </text>
                  </g>

                  {/* Node 4: Cansaço */}
                  <g
                    onClick={() => setActiveKey("cansaco")}
                    className="organic-node-group"
                    role="button"
                    tabIndex={0}
                    aria-label="Cansaço que o sono não resolve"
                    onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setActiveKey("cansaco")}
                  >
                    <circle cx="275" cy="252" r="28" fill="transparent" />
                    {activeKey === "cansaco" && (
                      <circle cx="275" cy="252" r="8" fill="none" stroke="#99AD75" strokeWidth="1.8" className="warm-ripple" />
                    )}
                    <circle cx="275" cy="252" r="8.5" fill="#7b8d5b" stroke="#F3EFEA" strokeWidth="2.4" />
                    <rect
                      x="142"
                      y="272"
                      width="266"
                      height="34"
                      rx="17"
                      className="fill-[#FBF7F0]/95 dark:fill-[#171D18]/95 stroke-[#1D221E]/20 dark:stroke-[#F3EFEA]/25"
                      strokeWidth="1.2"
                    />
                    <text
                      x="275"
                      y="294"
                      textAnchor="middle"
                      className="fill-[#1D221E] dark:fill-[#F3EFEA] text-[15px] font-medium"
                    >
                      Cansaço que o sono não resolve
                    </text>
                  </g>

                  {/* Node 5: Reencontro */}
                  <g
                    onClick={() => setActiveKey("reencontro")}
                    className="organic-node-group"
                    role="button"
                    tabIndex={0}
                    aria-label="Reencontro com quem você é"
                    onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setActiveKey("reencontro")}
                  >
                    <circle cx="370" cy="348" r="28" fill="transparent" />
                    {activeKey === "reencontro" && (
                      <circle cx="370" cy="348" r="8" fill="none" stroke="#8F3B40" strokeWidth="1.8" className="warm-ripple" />
                    )}
                    <circle cx="370" cy="348" r="8.5" fill="#67282c" stroke="#F3EFEA" strokeWidth="2.4" />
                    <rect
                      x="336"
                      y="370"
                      width="248"
                      height="34"
                      rx="17"
                      className="fill-[#FBF7F0]/95 dark:fill-[#171D18]/95 stroke-[#1D221E]/20 dark:stroke-[#F3EFEA]/25"
                      strokeWidth="1.2"
                    />
                    <text
                      x="460"
                      y="392"
                      textAnchor="middle"
                      className="fill-[#1D221E] dark:fill-[#F3EFEA] text-[15px] font-medium"
                    >
                      Reencontro com quem você é
                    </text>
                  </g>
                </svg>
              </div>

              <div className="flex flex-wrap gap-2 pt-3 border-t border-[#1D221E]/10 dark:border-[#F3EFEA]/10">
                {Object.values(EMPATHY_POINTS).map((item) => {
                  const isActive = item.id === activeKey;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveKey(item.id)}
                      className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                        isActive
                          ? "bg-wine text-[#F3EFEA] border-wineBright/50 shadow-sm"
                          : "bg-[#F3EDE2] dark:bg-[#171D18] text-[#575E55] dark:text-[#B4BDB2] border-[#1D221E]/12 dark:border-[#F3EFEA]/12 hover:border-wineBright"
                      }`}
                    >
                      {item.title}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Empathetic Reflection Card */}
          <div className="lg:col-span-5">
            <div className="rounded-[28px] sm:rounded-[34px] bg-[#FBF7F0] dark:bg-[#1F2721] border border-[#1D221E]/10 dark:border-[#F3EFEA]/12 p-6 sm:p-10 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <span
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-medium border ${
                    data.accent === "olive"
                      ? "bg-olive/20 text-oliveDark dark:text-oliveBright border-olive/35"
                      : "bg-wine/20 text-wine dark:text-wineBright border-wine/35"
                  }`}
                >
                  {data.badge}
                </span>
                <span className="font-serif italic text-sm text-[#575E55] dark:text-[#B4BDB2]">Olhar Existencial</span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl text-[#1D221E] dark:text-[#F3EFEA] leading-tight mb-4">
                {data.title}
              </h3>

              <p className="font-serif italic text-lg sm:text-xl text-wine dark:text-wineBright leading-snug mb-6 pb-6 border-b border-[#1D221E]/10 dark:border-[#F3EFEA]/10">
                {data.quote}
              </p>

              <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed">
                <p className="text-[15px] sm:text-[15px] text-[#575E55] dark:text-[#B4BDB2] font-normal leading-relaxed">{data.empathy}</p>

                <div className="p-4 rounded-2xl bg-[#F3EDE2] dark:bg-[#101411]/85 border border-[#1D221E]/8 dark:border-[#F3EFEA]/10">
                  <span className="text-[11px] uppercase tracking-widest font-semibold text-oliveDark dark:text-oliveBright block mb-1">
                    Como acolhemos na terapia
                  </span>
                  <p className="text-[#1D221E] dark:text-[#F3EFEA] text-[15px] font-normal leading-relaxed">
                    {data.care}
                  </p>
                </div>
              </div>

              <div className="mt-7 sm:mt-8 pt-6 border-t border-[#1D221E]/10 dark:border-[#F3EFEA]/10">
                <button
                  type="button"
                  onClick={handleCarry}
                  className="min-h-[48px] w-full tactile-btn bg-wine hover:bg-wineBright text-[#F3EFEA] font-medium text-sm py-3.5 px-6 rounded-full shadow-lg shadow-wine/30 border border-wineBright/35 cursor-pointer flex items-center justify-center gap-2.5"
                >
                  <span>Levar esse tema para a sessão</span>
                  <ArrowDownRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
