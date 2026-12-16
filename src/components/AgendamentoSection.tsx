"use client";

import { useEffect, useState } from "react";
import { Send, Video } from "lucide-react";
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  SCHEDULER_TOPICS,
  WHATSAPP_NUMBER,
} from "@/data/siteData";
import InstagramLogo from "./InstagramLogo";

export default function AgendamentoSection({ externalTopic }: { externalTopic?: string }) {
  const [selectedTopic, setSelectedTopic] = useState("Quando a mente não encontra descanso");
  const [customTopic, setCustomTopic] = useState("");
  const [selectedShift, setSelectedShift] = useState("Noite");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (externalTopic) {
      setSelectedTopic(externalTopic);
    }
  }, [externalTopic]);

  useEffect(() => {
    const topicForMessage =
      selectedTopic === "Outro assunto"
        ? customTopic.trim() || "Outro assunto"
        : selectedTopic;

    setMessage(
      `Olá, Beatriz! Vi seu site e gostaria de agendar uma sessão online. Gostaria de conversar sobre "${topicForMessage}" e tenho preferência pelo período da ${selectedShift.toLowerCase()}.`
    );
  }, [selectedTopic, customTopic, selectedShift]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <section
      id="agendar"
      className="py-20 sm:py-24 md:py-32 px-5 sm:px-8 md:px-12 bg-[#1A211C] dark:bg-[#101411] text-[#F3EFEA] relative overflow-hidden border-t border-[#F3EFEA]/10"
    >
      <div
        className="absolute -top-24 right-0 w-96 h-96 rounded-full bg-wine/25 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-olive/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 reveal-up">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-olive/20 border border-olive/35 text-oliveBright text-xs font-medium mb-4">
            <Video className="w-3.5 h-3.5" />
            Atendimento 100% Online • Adolescentes e Adultos
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#F3EFEA] font-normal">
            Vamos conversar?
          </h2>
          <p className="text-[15px] sm:text-base text-[#B4BDB2] font-normal mt-3">
            Escolha o tema e o período que preferir para gerar sua mensagem pronta e iniciar o contato pelo WhatsApp.
          </p>
        </div>

        <div className="rounded-[28px] sm:rounded-[32px] bg-[#FBF7F0] dark:bg-[#171D18] text-[#1D221E] dark:text-[#F3EFEA] p-6 sm:p-10 md:p-12 shadow-2xl border border-[#F3EFEA]/15">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-wine dark:text-wineBright font-semibold">
                  07 — Agendamento Online
                </span>
                <h3 className="font-serif text-2xl sm:text-4xl mt-1">
                  Monte sua mensagem para o WhatsApp
                </h3>
              </div>

              <div>
                <span className="block text-xs uppercase tracking-widest text-[#575E55] dark:text-[#B4BDB2] font-semibold mb-2.5">
                  1. Tema que gostaria de conversar
                </span>
                <div className="flex flex-wrap gap-2">
                  {SCHEDULER_TOPICS.map((topic) => {
                    const isSelected = topic === selectedTopic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        className={`min-h-[40px] px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                          isSelected
                            ? "bg-wine text-[#F3EFEA] border-wineBright/50 shadow-sm"
                            : "bg-[#F3EDE2] dark:bg-[#101411] text-[#1D221E] dark:text-[#F3EFEA] border-[#1D221E]/12 dark:border-[#F3EFEA]/12 hover:border-wineBright"
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
                {selectedTopic === "Outro assunto" && (
                  <div className="mt-3">
                    <label htmlFor="custom-topic" className="block text-xs text-[#575E55] dark:text-[#B4BDB2] mb-2">
                      Descreva brevemente o assunto
                    </label>
                    <input
                      id="custom-topic"
                      type="text"
                      value={customTopic}
                      onChange={(e) => setCustomTopic(e.target.value)}
                      placeholder="Ex.: ansiedade no trabalho"
                      className="w-full min-h-[44px] rounded-xl bg-[#F3EDE2] dark:bg-[#101411] border border-[#1D221E]/12 dark:border-[#F3EFEA]/12 px-3.5 text-sm text-[#1D221E] dark:text-[#F3EFEA] placeholder:text-[#575E55]/70 dark:placeholder:text-[#B4BDB2]/70 focus:outline-none focus:border-wineBright"
                    />
                  </div>
                )}
              </div>

              <div>
                <span className="block text-xs uppercase tracking-widest text-[#575E55] dark:text-[#B4BDB2] font-semibold mb-2.5">
                  2. Período preferido para a sessão
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {["Manhã", "Tarde", "Noite"].map((shift) => {
                    const isSelected = selectedShift === shift;
                    return (
                      <button
                        key={shift}
                        type="button"
                        onClick={() => setSelectedShift(shift)}
                        className={`min-h-[42px] px-5 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                          isSelected
                            ? "bg-olive text-[#F3EFEA] border-olive"
                            : "border-[#1D221E]/15 dark:border-[#F3EFEA]/15"
                        }`}
                      >
                        {shift}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#F3EDE2] dark:bg-[#101411] border border-[#1D221E]/12 dark:border-[#F3EFEA]/12 p-5 sm:p-6 space-y-5">
                <div className="flex items-center justify-between text-xs text-[#575E55] dark:text-[#B4BDB2]">
                  <span className="flex items-center gap-1.5 font-medium">
                    <span className="w-2 h-2 rounded-full bg-oliveBright" />
                    Prévia da mensagem
                  </span>
                  <span>Editável antes de enviar</span>
                </div>

                <label htmlFor="wa-preview-text" className="sr-only">
                  Mensagem para o WhatsApp
                </label>
                <textarea
                  id="wa-preview-text"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl bg-[#FBF7F0] dark:bg-[#171D18] border border-[#1D221E]/12 dark:border-[#F3EFEA]/12 p-3.5 text-sm text-[#1D221E] dark:text-[#F3EFEA] focus:outline-none focus:border-wineBright resize-none leading-relaxed"
                />

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] flex-1 tactile-btn bg-wine hover:bg-wineBright text-[#F3EFEA] font-medium text-sm py-3.5 px-5 rounded-full shadow-lg shadow-wine/30 border border-wineBright/35 text-center inline-flex items-center justify-center gap-2"
                  >
                    <span>Enviar no WhatsApp</span>
                    <Send className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="min-h-[48px] px-5 py-3.5 rounded-full border border-[#1D221E]/15 dark:border-[#F3EFEA]/15 hover:border-wineBright text-xs font-medium transition-colors cursor-pointer"
                  >
                    {copied ? "Copiado!" : "Copiar"}
                  </button>
                </div>

                <div className="pt-3 border-t border-[#1D221E]/10 dark:border-[#F3EFEA]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#575E55] dark:text-[#B4BDB2]">
                  <span>Ou envie uma mensagem pelo Instagram:</span>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-wine dark:text-wineBright font-medium hover:underline"
                  >
                    <InstagramLogo className="w-3.5 h-3.5 shrink-0" />
                    <span>{INSTAGRAM_HANDLE}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
