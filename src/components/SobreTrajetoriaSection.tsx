"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, TIMELINE_ITEMS } from "@/data/siteData";
import InstagramLogo from "./InstagramLogo";

export default function SobreTrajetoriaSection({
  timelineRef,
  timelineProgress,
}: {
  timelineRef: React.RefObject<HTMLDivElement | null>;
  timelineProgress: number;
}) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <section
      id="trajetoria"
      className="py-20 sm:py-24 md:py-32 px-5 sm:px-8 md:px-12 border-t border-[#1D221E]/10 dark:border-[#F3EFEA]/10"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left Sticky Profile Card (5 cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="rounded-[28px] sm:rounded-[32px] bg-[#F3EDE2] dark:bg-[#171D18] p-6 sm:p-8 border border-[#1D221E]/12 dark:border-[#F3EFEA]/12 shadow-2xl">
            <div className="flex items-center gap-4 mb-5">
              <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-wineBright bg-[#1F2721] flex items-center justify-center shrink-0">
                {avatarFailed ? (
                  <span className="font-serif italic text-xl text-[#F3EFEA]">BA</span>
                ) : (
                  <img
                    src="/beatriz.jpg"
                    alt="Beatriz Alcaças — Psicóloga Clínica"
                    loading="lazy"
                    onError={() => setAvatarFailed(true)}
                    className="w-full h-full object-cover object-top"
                  />
                )}
              </div>
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1D221E] dark:text-[#F3EFEA] leading-none">
                  Beatriz Alcaças
                </h3>
                <p className="text-xs text-[#575E55] dark:text-[#B4BDB2] mt-1.5">
                  Psicóloga Clínica • CRP 06/223068
                </p>
              </div>
            </div>

            <p className="text-[15px] text-[#575E55] dark:text-[#B4BDB2] leading-relaxed font-normal mb-4">
              Formada pela{" "}
              <strong className="font-medium text-[#1D221E] dark:text-[#F3EFEA]">
                Universidade Anhembi Morumbi
              </strong>
              , atuo exclusivamente online com{" "}
              <strong className="font-medium text-[#1D221E] dark:text-[#F3EFEA]">
                adolescentes e adultos
              </strong>
              , oferecendo um espaço seguro e acolhedor para quem busca equilíbrio emocional e autoconhecimento.
            </p>

            <p className="text-[15px] text-[#575E55] dark:text-[#B4BDB2] leading-relaxed font-normal mb-6">
              Além da psicologia, sou apaixonada por{" "}
              <span className="text-wine dark:text-wineBright font-medium">livros e viagens</span>, que ampliam meu olhar sobre a subjetividade, as culturas e as diferentes formas de existir no mundo.
            </p>

            <div className="mb-6">
              <span className="text-[10px] uppercase tracking-widest text-oliveDark dark:text-oliveBright font-semibold block mb-2.5">
                Frentes de Experiência Clínica
              </span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Ansiedade",
                  "Autoconhecimento",
                  "Autoestima",
                  "Depressão",
                  "Estresse",
                  "Conflitos Amorosos & Ciúmes",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-[#FBF7F0] dark:bg-[#101411] text-xs text-[#1D221E] dark:text-[#F3EFEA] border border-[#1D221E]/10 dark:border-[#F3EFEA]/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-[#1D221E]/10 dark:border-[#F3EFEA]/10 flex flex-wrap items-center justify-between gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] inline-flex items-center gap-2 text-xs font-medium text-[#1D221E] dark:text-[#F3EFEA] hover:text-wineBright transition-colors"
              >
                <InstagramLogo />
                <span>{INSTAGRAM_HANDLE}</span>
              </a>

              <a
                href="#agendar"
                className="min-h-[44px] tactile-btn bg-wine hover:bg-wineBright text-[#F3EFEA] text-xs font-medium py-2.5 px-5 rounded-full border border-wineBright/35 inline-flex items-center gap-1.5"
              >
                <span>Agendar conversa</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Vertical Academic Timeline (7 cols) */}
        <div ref={timelineRef} className="lg:col-span-7 space-y-8 sm:space-y-10" id="timeline-container">
          <div className="reveal-up">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-oliveDark dark:text-oliveBright font-semibold block mb-3">
              04 — Trajetória &amp; Formação Acadêmica
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1D221E] dark:text-[#F3EFEA] font-normal leading-tight">
              Escuta fundamentada, humana e em constante aprofundamento.
            </h2>
            <p className="text-[15px] sm:text-base md:text-lg text-[#575E55] dark:text-[#B4BDB2] leading-relaxed mt-4 sm:mt-5 font-normal">
              Minha escolha pela perspectiva <strong className="font-medium text-[#1D221E] dark:text-[#F3EFEA]">Fenomenológico-Existencial</strong> parte da compreensão de que cada pessoa é única em sua maneira de viver e experimentar o mundo. Acredito na potência do encontro, da escuta e do diálogo como caminhos para compreender a própria história e reconhecer novas possibilidades de existir.
            </p>
          </div>

          <div className="relative pl-7 sm:pl-10 space-y-6 sm:space-y-7 pt-2">
            <div
              className="absolute left-2.5 top-2 bottom-2 w-[2px] bg-[#1D221E]/12 dark:bg-[#F3EFEA]/12"
              aria-hidden="true"
            />
            <div
              className="absolute left-2.5 top-2 w-[2px] bg-wineBright origin-top transition-all duration-150"
              style={{ height: `${timelineProgress}%` }}
              aria-hidden="true"
            />

            {TIMELINE_ITEMS.map((item) => (
              <article
                key={item.title}
                className="relative reveal-up p-5 rounded-2xl bg-[#F3EDE2]/70 dark:bg-[#171D18]/85 border border-[#1D221E]/8 dark:border-[#F3EFEA]/10"
              >
                <span
                  className={`absolute -left-[25px] sm:-left-[37px] top-6 w-3.5 h-3.5 rounded-full bg-[#FBF7F0] dark:bg-[#101411] border-2 ${
                    item.accent === "olive" ? "border-oliveBright" : "border-wineBright"
                  }`}
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span
                    className={`text-xs uppercase tracking-widest font-semibold ${
                      item.accent === "olive"
                        ? "text-oliveDark dark:text-oliveBright"
                        : "text-wine dark:text-wineBright"
                    }`}
                  >
                    {item.tag}
                  </span>
                  <span className="text-xs text-[#575E55] dark:text-[#B4BDB2]">{item.institution}</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl text-[#1D221E] dark:text-[#F3EFEA]">
                  {item.title}
                </h3>
                <p className="text-[#575E55] dark:text-[#B4BDB2] text-[15px] leading-relaxed mt-1.5 font-normal">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
