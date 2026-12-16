"use client";

import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ManifestoSection from "@/components/ManifestoSection";
import MapaDoSentirSection from "@/components/MapaDoSentirSection";
import PausaGuiadaSection from "@/components/PausaGuiadaSection";
import SobreTrajetoriaSection from "@/components/SobreTrajetoriaSection";
import AvaliacoesGoogleSection from "@/components/AvaliacoesGoogleSection";
import FaqSection from "@/components/FaqSection";
import AgendamentoSection from "@/components/AgendamentoSection";
import Footer from "@/components/Footer";
import { WHATSAPP_NUMBER } from "@/data/siteData";

export default function HomePage() {
  const [readingProgress, setReadingProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const [litWords, setLitWords] = useState(0);
  const [timelineProgress, setTimelineProgress] = useState(0);
  const [carriedTopic, setCarriedTopic] = useState<string | undefined>(undefined);

  const manifestoRef = useRef<HTMLParagraphElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight - vh;

      if (docHeight > 0) {
        setReadingProgress(Math.min(100, (scrollY / docHeight) * 100));
      }

      setScrolled(scrollY > 30);

      if (window.innerWidth >= 1024 && scrollY < 750) {
        setParallaxOffset(scrollY * -0.05);
      } else {
        setParallaxOffset(0);
      }

      if (manifestoRef.current) {
        const mRect = manifestoRef.current.getBoundingClientRect();
        const prog = Math.min(1, Math.max(0, (vh * 0.85 - mRect.top) / (vh * 0.55)));
        const totalManifestoWords = manifestoRef.current.querySelectorAll(".manifesto-word").length;
        setLitWords(Math.floor(prog * totalManifestoWords));
      }

      if (timelineRef.current) {
        const tRect = timelineRef.current.getBoundingClientRect();
        const tProg = Math.min(1, Math.max(0, (vh * 0.65 - tRect.top) / (tRect.height * 0.82)));
        setTimelineProgress(tProg * 100);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".reveal-up").forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-olive via-wine to-wineBright"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      <Navbar scrolled={scrolled} />

      <main>
        <HeroSection parallaxOffset={parallaxOffset} />
        <ManifestoSection manifestoRef={manifestoRef} litCount={litWords} />
        <MapaDoSentirSection onCarryTopic={(t) => setCarriedTopic(t)} />
        <PausaGuiadaSection />
        <SobreTrajetoriaSection timelineRef={timelineRef} timelineProgress={timelineProgress} />
        <AvaliacoesGoogleSection />
        <FaqSection />
        <AgendamentoSection externalTopic={carriedTopic} />
      </main>

      <Footer />

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá, Beatriz! Encontrei seu site e gostaria de saber mais sobre a psicoterapia online.")}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar com Beatriz pelo WhatsApp"
        className="fixed bottom-4 right-4 z-40 lg:hidden inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
      >
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.875 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.437-9.884 9.893-9.884 2.64.001 5.12 1.03 6.983 2.894a9.825 9.825 0 0 1 2.888 6.99c-.003 5.45-4.438 9.892-9.891 9.892m8.413-18.306A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.89c0 2.096.547 4.142 1.588 5.946L0 24l6.335-1.662a11.87 11.87 0 0 0 5.71 1.455h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.479-8.421z" />
        </svg>
      </a>
    </>
  );
}
