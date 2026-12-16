"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Volume2, VolumeX, Wind } from "lucide-react";

const RING_CIRCUMFERENCE = 2 * Math.PI * 112;

export default function PausaGuiadaSection() {
  const [running, setRunning] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [countdown, setCountdown] = useState(4);
  const [instruction, setInstruction] = useState("Inspire");
  const [subhint, setSubhint] = useState("Expanda suave");
  const [cycles, setCycles] = useState(0);

  const ringRef = useRef<SVGCircleElement | null>(null);
  const coreRef = useRef<HTMLDivElement | null>(null);
  const haloRef = useRef<HTMLDivElement | null>(null);

  const runningRef = useRef(running);
  const audioEnabledRef = useRef(audioEnabled);
  const elapsedMsRef = useRef(0);
  const lastTsRef = useRef<number | null>(null);
  const lastCycleIdxRef = useRef(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    runningRef.current = running;
  }, [running]);

  useEffect(() => {
    audioEnabledRef.current = audioEnabled;
  }, [audioEnabled]);

  const initAmbientAudio = () => {
    if (audioCtxRef.current) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const gain = ctx.createGain();
    gain.gain.value = 0.0001;
    gain.connect(ctx.destination);

    [87.31, 130.81, 196.0, 220.0].forEach((freq) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      osc.type = "sine";
      osc.frequency.value = freq;
      filter.type = "lowpass";
      filter.frequency.value = 320;
      osc.connect(filter);
      filter.connect(gain);
      osc.start();
    });

    audioCtxRef.current = ctx;
    masterGainRef.current = gain;
  };

  const toggleAudio = () => {
    const next = !audioEnabled;
    setAudioEnabled(next);
    if (next) {
      initAmbientAudio();
      if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
    } else if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(0.0001, audioCtxRef.current.currentTime, 0.25);
    }
  };

  const togglePlay = () => {
    const next = !running;
    setRunning(next);
    if (next) {
      lastTsRef.current = performance.now();
    } else if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(0.0001, audioCtxRef.current.currentTime, 0.2);
    }
  };

  const resetBreath = () => {
    elapsedMsRef.current = 0;
    lastCycleIdxRef.current = 0;
    lastTsRef.current = performance.now();
    setCycles(0);
    setRunning(false);
    setPhaseIndex(0);
    setCountdown(4);
    setInstruction("Inspire");
    setSubhint("Expanda suave");
    if (ringRef.current) ringRef.current.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
    if (coreRef.current) coreRef.current.style.transform = "scale(0.84)";
    if (haloRef.current) {
      haloRef.current.style.transform = "scale(0.84)";
      haloRef.current.style.opacity = "0.55";
    }
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(0.0001, audioCtxRef.current.currentTime, 0.2);
    }
  };

  useEffect(() => {
    let rafId: number;

    const loop = (now: number) => {
      if (lastTsRef.current === null) lastTsRef.current = now;
      const dt = now - lastTsRef.current;
      lastTsRef.current = now;

      if (runningRef.current) {
        elapsedMsRef.current += dt;
        const cycleDuration = 12000;
        const currentCycleIdx = Math.floor(elapsedMsRef.current / cycleDuration);

        if (currentCycleIdx > lastCycleIdxRef.current) {
          lastCycleIdxRef.current = currentCycleIdx;
          setCycles((c) => c + 1);
        }

        const cyclePos = (elapsedMsRef.current % cycleDuration) / 1000;
        let nextPhase = 0;
        let secondsLeft = 4;
        let scaleFactor = 0.84;
        let ringProgress = 0;

        if (cyclePos < 4) {
          nextPhase = 0;
          const p = cyclePos / 4;
          const eased = 0.5 - 0.5 * Math.cos(Math.PI * p);
          secondsLeft = Math.ceil(4 - cyclePos);
          scaleFactor = 0.84 + 0.24 * eased;
          ringProgress = eased * 0.333;
          setInstruction("Inspire");
          setSubhint("Expanda suave");
        } else if (cyclePos < 8) {
          nextPhase = 1;
          const p = (cyclePos - 4) / 4;
          secondsLeft = Math.ceil(8 - cyclePos);
          scaleFactor = 1.08 + Math.sin(p * Math.PI * 2) * 0.012;
          ringProgress = 0.333 + p * 0.333;
          setInstruction("Sustente");
          setSubhint("Apenas observe");
        } else {
          nextPhase = 2;
          const p = (cyclePos - 8) / 4;
          const eased = 0.5 - 0.5 * Math.cos(Math.PI * p);
          secondsLeft = Math.ceil(12 - cyclePos);
          scaleFactor = 1.08 - 0.24 * eased;
          ringProgress = 0.666 + eased * 0.334;
          setInstruction("Solte");
          setSubhint("Relaxe os ombros");
        }

        setPhaseIndex(nextPhase);
        setCountdown(Math.max(1, secondsLeft));

        if (ringRef.current) {
          ringRef.current.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ringProgress));
        }
        if (coreRef.current) {
          coreRef.current.style.transform = `scale(${scaleFactor.toFixed(4)})`;
        }
        if (haloRef.current) {
          haloRef.current.style.transform = `scale(${(scaleFactor * 1.05).toFixed(4)})`;
          haloRef.current.style.opacity =
            nextPhase === 1 ? "0.82" : (0.4 + (scaleFactor - 0.84) * 1.5).toFixed(2);
        }

        if (audioEnabledRef.current && masterGainRef.current && audioCtxRef.current) {
          const norm = (scaleFactor - 0.84) / 0.24;
          masterGainRef.current.gain.setTargetAtTime(
            0.012 + norm * 0.03,
            audioCtxRef.current.currentTime,
            0.15
          );
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const pills = [
    { step: "01 • 4s", label: "Inspire" },
    { step: "02 • 4s", label: "Sustente" },
    { step: "03 • 4s", label: "Solte" },
  ];

  return (
    <section id="pausa-444" className="py-20 sm:py-24 md:py-32 px-5 sm:px-8 md:px-12 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center" aria-hidden="true">
        <div className="w-[360px] sm:w-[520px] h-[360px] sm:h-[520px] rounded-full bg-gradient-to-tr from-wine/20 via-transparent to-olive/15 blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10 reveal-up">
        <div className="rounded-[28px] sm:rounded-[36px] bg-[#F3EDE2]/90 dark:bg-[#171D18]/95 border border-[#1D221E]/12 dark:border-[#F3EFEA]/12 p-6 sm:p-12 md:p-14 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5 sm:space-y-6">
              <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-oliveDark dark:text-oliveBright font-semibold">
                <Wind className="w-4 h-4" />
                03 — Pausa Guiada 4-4-4
              </span>

              <h2 className="font-serif text-3xl sm:text-5xl text-[#1D221E] dark:text-[#F3EFEA] font-normal leading-tight">
                Para desacelerar um pouco, respire comigo.
              </h2>

              <p className="text-[15px] sm:text-base text-[#575E55] dark:text-[#B4BDB2] font-normal leading-relaxed">
                Em um ritmo confortável, acompanhe o movimento do círculo. Se houver desconforto, retorne ao ritmo natural da respiração.
              </p>

              <div className="grid grid-cols-3 gap-2 sm:gap-2.5 pt-1">
                {pills.map((pill, idx) => {
                  const isActive = phaseIndex === idx;
                  return (
                    <div
                      key={pill.label}
                      className={`rounded-2xl p-3 sm:p-3.5 border transition-all duration-300 ${
                        isActive
                          ? "border-wineBright bg-wine/20"
                          : "border-[#1D221E]/10 dark:border-[#F3EFEA]/10 bg-[#FBF7F0]/50 dark:bg-[#101411]/50"
                      }`}
                    >
                      <span
                        className={`text-[10px] uppercase tracking-widest font-semibold block ${
                          isActive
                            ? "text-wine dark:text-wineBright"
                            : "text-oliveDark dark:text-oliveBright"
                        }`}
                      >
                        {pill.step}
                      </span>
                      <span className="font-serif text-base sm:text-lg text-[#1D221E] dark:text-[#F3EFEA]">
                        {pill.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="min-h-[44px] tactile-btn bg-wine hover:bg-wineBright text-[#F3EFEA] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full shadow-lg shadow-wine/30 border border-wineBright/35 cursor-pointer inline-flex items-center gap-2"
                >
                  {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{running ? "Pausar" : "Retomar"}</span>
                </button>

                <button
                  type="button"
                  onClick={resetBreath}
                  className="min-h-[44px] px-4 py-2.5 rounded-full border border-[#1D221E]/15 dark:border-[#F3EFEA]/15 bg-[#FBF7F0] dark:bg-[#101411] text-xs font-medium text-[#1D221E] dark:text-[#F3EFEA] hover:border-wineBright transition-colors cursor-pointer inline-flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#575E55] dark:text-[#B4BDB2]" />
                  <span>Reiniciar</span>
                </button>

                <button
                  type="button"
                  onClick={toggleAudio}
                  className="min-h-[44px] px-4 py-2.5 rounded-full border border-[#1D221E]/15 dark:border-[#F3EFEA]/15 bg-[#FBF7F0] dark:bg-[#101411] text-xs font-medium text-[#1D221E] dark:text-[#F3EFEA] hover:border-olive transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  {audioEnabled ? (
                    <Volume2 className="w-4 h-4 text-oliveBright" />
                  ) : (
                    <VolumeX className="w-4 h-4 text-oliveBright" />
                  )}
                  <span>{audioEnabled ? "Som ambiente: Ativo" : "Som ambiente: Off"}</span>
                </button>
              </div>

              <div className="text-xs text-[#575E55] dark:text-[#B4BDB2] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-oliveBright" />
                <span>
                  Ciclos concluídos:{" "}
                  <strong className="text-[#1D221E] dark:text-[#F3EFEA]">{cycles}</strong>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 flex items-center justify-center py-2">
              <div className="relative w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] flex items-center justify-center select-none">
                <div
                  ref={haloRef}
                  id="breath-halo"
                  className="absolute inset-5 rounded-full opacity-55 blur-xl"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(143,59,64,0.58) 0%, rgba(123,141,91,0.25) 60%, transparent 100%)",
                    transform: "scale(0.82)",
                  }}
                  aria-hidden="true"
                />

                <svg className="w-full h-full -rotate-90 relative z-10" viewBox="0 0 260 260" aria-hidden="true">
                  <defs>
                    <linearGradient id="breathStrokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8F3B40" />
                      <stop offset="50%" stopColor="#67282c" />
                      <stop offset="100%" stopColor="#99AD75" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="130"
                    cy="130"
                    r="112"
                    fill="none"
                    className="stroke-[#1D221E]/10 dark:stroke-[#F3EFEA]/10"
                    strokeWidth="2"
                  />
                  <circle
                    ref={ringRef}
                    id="breath-progress-ring"
                    cx="130"
                    cy="130"
                    r="112"
                    fill="none"
                    stroke="url(#breathStrokeGrad)"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    strokeDasharray="703.72"
                    strokeDashoffset="703.72"
                  />
                  <circle
                    cx="130"
                    cy="130"
                    r="88"
                    fill="none"
                    className="stroke-[#1D221E]/10 dark:stroke-[#F3EFEA]/10"
                    strokeWidth="1"
                    strokeDasharray="3 6"
                  />
                </svg>

                <div
                  ref={coreRef}
                  id="breath-core"
                  className="absolute z-20 w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-[#FBF7F0] dark:bg-[#101411] border border-wine/40 dark:border-wineBright/35 shadow-2xl flex flex-col items-center justify-center text-center px-3"
                  style={{ transform: "scale(0.84)" }}
                >
                  <span className="font-serif text-5xl sm:text-6xl font-normal text-wine dark:text-wineBright leading-none">
                    {countdown}
                  </span>
                  <span className="font-serif italic text-lg sm:text-xl text-[#1D221E] dark:text-[#F3EFEA] mt-1.5 leading-tight">
                    {instruction}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-oliveDark dark:text-oliveBright mt-1">
                    {subhint}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
