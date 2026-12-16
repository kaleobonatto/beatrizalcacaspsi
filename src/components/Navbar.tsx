"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Moon, Sun } from "lucide-react";

export default function Navbar({ scrolled }: { scrolled: boolean }) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("beatriz_theme_mode");
      if (saved === "dark") {
        document.documentElement.classList.add("dark");
        setIsDark(true);
      } else {
        document.documentElement.classList.remove("dark");
        setIsDark(false);
      }
    } catch {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    }
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("beatriz_theme_mode", nextDark ? "dark" : "light");
    } catch {}
  };

  return (
    <header
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-4 sm:px-8 md:px-12 ${
        scrolled
          ? "bg-[#FBF7F0]/90 dark:bg-[#101411]/90 backdrop-blur-md border-b border-[#1D221E]/10 dark:border-[#F3EFEA]/10 py-3.5"
          : "py-4 sm:py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
        <a href="#" className="flex items-center gap-2.5 sm:gap-3 min-w-0" aria-label="Beatriz Alcaças — Início">
          <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-oliveBright/45 shrink-0 bg-olive">
            <img src="/beatriz-logo-mark.png" alt="" className="w-full h-full object-cover" />
          </span>
          <div className="flex flex-col min-w-0">
            <span className="font-serif text-lg sm:text-2xl tracking-tight font-medium leading-none text-[#1D221E] dark:text-[#F3EFEA] truncate">
              Beatriz Alcaças
            </span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#575E55] dark:text-[#B4BDB2] mt-1 truncate">
              CRP 06/223068 • Online
            </span>
          </div>
        </a>

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-6 text-sm text-[#575E55] dark:text-[#B4BDB2]">
          <a href="#abordagem" className="hover:text-wineBright transition-colors">
            Abordagem
          </a>
          <a href="#mapa-do-sentir" className="hover:text-wineBright transition-colors">
            Mapa do Sentir
          </a>
          <a href="#pausa-444" className="hover:text-wineBright transition-colors">
            Pausa 4-4-4
          </a>
          <a href="#trajetoria" className="hover:text-wineBright transition-colors">
            Trajetória
          </a>
          <a href="#avaliacoes" className="hover:text-wineBright transition-colors">
            Avaliações
          </a>
          <a href="#duvidas" className="hover:text-wineBright transition-colors">
            Dúvidas
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            id="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label="Alternar entre Modo Noite e Modo Claro"
            className="min-h-[42px] sm:min-h-[44px] flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-full border border-[#1D221E]/15 dark:border-[#F3EFEA]/15 bg-[#F3EDE2]/85 dark:bg-[#171D18]/90 text-[#1D221E] dark:text-[#F3EFEA] hover:border-olive transition-all cursor-pointer text-xs font-medium"
          >
            {isDark ? (
              <span className="inline-flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5 text-oliveBright" />
                <span className="hidden sm:inline">Modo Claro</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5">
                <Moon className="w-3.5 h-3.5 text-wine" />
                <span className="hidden sm:inline">Modo Noite</span>
              </span>
            )}
          </button>

          <a
            href="#agendar"
            className="min-h-[42px] sm:min-h-[44px] tactile-btn bg-wine hover:bg-wineBright text-[#F3EFEA] text-xs sm:text-sm font-medium px-3.5 sm:px-6 py-2.5 rounded-full shadow-lg shadow-wine/30 border border-wineBright/35 inline-flex items-center gap-1.5"
          >
            <span>Agendar</span>
            <span className="hidden sm:inline">conversa</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
