"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/siteData";
import InstagramLogo from "./InstagramLogo";

export default function HeroSection({ parallaxOffset }: { parallaxOffset: number }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 md:pt-40 md:pb-28 px-5 sm:px-8 md:px-12 overflow-hidden">
      <div
        className="absolute top-20 -left-24 w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] rounded-full bg-olive/12 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 w-[340px] sm:w-[440px] h-[340px] sm:h-[440px] rounded-full bg-wine/25 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
        <div className="lg:col-span-7 space-y-6 sm:space-y-7 reveal-up is-visible">
          <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-olive/15 border border-olive/35 text-oliveDark dark:text-oliveBright text-[11px] sm:text-xs font-medium leading-snug">
            <span className="w-2 h-2 rounded-full bg-oliveBright animate-pulse shrink-0" />
            <span>Atendimento 100% Online • Adolescentes e Adultos • CRP 06/223068</span>
          </div>

          <h1 className="font-serif text-[38px] sm:text-5xl md:text-[62px] leading-[1.08] tracking-tight font-normal text-[#1D221E] dark:text-[#F3EFEA]">
            Um espaço seguro para{" "}você 
            <span className="italic text-wine dark:text-wineBright"> ser, sentir e se compreender</span>, sem precisar ter todas as respostas.
          </h1>

          <p className="text-[15px] sm:text-base md:text-lg text-[#575E55] dark:text-[#B4BDB2] leading-relaxed max-w-xl font-normal">
            Nem sempre é fácil compreender o que sentimos, lidar com o que vivemos ou encontrar 
            caminhos em meio a tantas expectativas. A psicoterapia pode ser um             <strong className="font-medium text-[#1D221E] dark:text-[#F3EFEA]">
              espaço para olhar com mais atenção
            </strong> para sua história, suas relações e para aquilo que faz sentido em sua vida.{" "}
          </p>

          <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            <a
              href="#agendar"
              className="min-h-[48px] tactile-btn bg-wine hover:bg-wineBright text-[#F3EFEA] font-medium text-sm md:text-base px-7 py-3.5 rounded-full shadow-xl shadow-wine/35 border border-wineBright/35 inline-flex items-center justify-center gap-2.5"
            >
              <span>Agendar primeira conversa</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-full border border-[#1D221E]/15 dark:border-[#F3EFEA]/15 bg-[#F3EDE2]/70 dark:bg-[#171D18]/85 text-sm font-medium text-[#1D221E] dark:text-[#F3EFEA] hover:border-wineBright transition-colors"
            >
              <InstagramLogo />
              <span>{INSTAGRAM_HANDLE}</span>
            </a>
          </div>
        </div>

        <div
          className="lg:col-span-5 flex justify-center lg:justify-end reveal-up is-visible"
          style={{ transitionDelay: "120ms" }}
        >
          <div
            id="hero-portrait-parallax"
            className="relative w-full max-w-[340px] sm:max-w-[390px]"
            style={{ transform: `translateY(${parallaxOffset}px)` }}
          >
            <div
              className="hidden sm:block absolute -inset-3 rounded-t-[210px] rounded-b-[32px] border border-wine/40 dark:border-wineBright/30 translate-x-2 translate-y-2 pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative rounded-t-[180px] sm:rounded-t-[200px] rounded-b-[28px] bg-[#F3EDE2] dark:bg-[#171D18] p-2.5 sm:p-3 border border-[#1D221E]/12 dark:border-[#F3EFEA]/15 shadow-2xl">
              <div className="relative rounded-t-[170px] sm:rounded-t-[188px] rounded-b-[20px] overflow-hidden aspect-[4/4.6] bg-[#1A211C] flex items-center justify-center">
                {imgFailed ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#1F2721] via-[#171D18] to-[#101411]">
                    <svg
                      className="w-28 h-28 sm:w-36 sm:h-36 text-olive/45 mb-3"
                      viewBox="0 0 160 160"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <circle cx="80" cy="80" r="72" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                      <circle cx="80" cy="80" r="58" stroke="#8F3B40" strokeWidth="1.2" opacity="0.6" />
                      <path d="M80 122 C80 92, 80 62, 80 36" stroke="#99AD75" strokeWidth="1.5" strokeLinecap="round" />
                      <path
                        d="M80 86 C62 78, 52 64, 58 54 C68 52, 78 66, 80 86 Z"
                        fill="rgba(123,141,91,0.22)"
                        stroke="#99AD75"
                        strokeWidth="1.2"
                      />
                      <path
                        d="M80 68 C98 60, 108 46, 102 36 C92 34, 82 48, 80 68 Z"
                        fill="rgba(143,59,64,0.28)"
                        stroke="#8F3B40"
                        strokeWidth="1.2"
                      />
                    </svg>
                    <span className="font-serif italic text-2xl sm:text-3xl text-[#F3EFEA]/90 tracking-wide">
                      Beatriz Alcaças
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-oliveBright mt-1">
                      Psicologia Clínica
                    </span>
                  </div>
                ) : (
                  <img
                    src="/beatriz.jpg"
                    alt="Beatriz Alcaças — Psicóloga Clínica CRP 06/223068"
                    loading="eager"
                    fetchPriority="high"
                    onError={() => setImgFailed(true)}
                    className="relative z-10 w-full h-full object-cover object-top"
                  />
                )}

                <div
                  className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#101411]/90 via-[#101411]/45 to-transparent z-10 pointer-events-none"
                  aria-hidden="true"
                />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 z-20 rounded-2xl bg-[#101411]/82 backdrop-blur-md border border-[#F3EFEA]/12 px-4 py-3 text-center">
                  <p className="font-serif italic text-sm sm:text-base text-[#F3EFEA] leading-snug">
                    “Aqui, você encontra espaço para ser, sentir e transformar.”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
