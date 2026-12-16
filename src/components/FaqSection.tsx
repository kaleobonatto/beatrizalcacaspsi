"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/siteData";

export default function FaqSection() {
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({});

  const toggleFaq = (idx: number) => {
    setOpenIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section id="duvidas" className="py-20 sm:py-24 md:py-28 px-5 sm:px-8 md:px-12">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10 sm:mb-12 reveal-up">
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-oliveDark dark:text-oliveBright font-semibold block mb-3">
            06 — Dúvidas Frequentes
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#1D221E] dark:text-[#F3EFEA] font-normal">
            Perguntas comuns antes de começar
          </h2>
        </div>

        <div className="space-y-3.5">
          {FAQS.map((item, idx) => {
            const isOpen = !!openIndices[idx];
            return (
              <div
                key={item.question}
                className={`faq-item rounded-2xl bg-[#F3EDE2]/75 dark:bg-[#171D18] border border-[#1D221E]/10 dark:border-[#F3EFEA]/10 overflow-hidden ${
                  isOpen ? "is-open" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  aria-expanded={isOpen}
                  className="min-h-[56px] w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-serif text-xl sm:text-2xl text-[#1D221E] dark:text-[#F3EFEA]">
                    {item.question}
                  </span>
                  <ChevronDown className="faq-chevron w-5 h-5 text-wine dark:text-wineBright shrink-0" />
                </button>
                <div className="faq-answer">
                  <div className="faq-answer-inner whitespace-pre-line px-5 sm:px-6 pb-5 text-[15px] text-[#575E55] dark:text-[#B4BDB2] leading-relaxed font-normal">
                    {item.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
