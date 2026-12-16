import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/siteData";
import InstagramLogo from "./InstagramLogo";

export default function Footer() {
  return (
    <footer className="border-t border-[#1D221E]/12 dark:border-[#F3EFEA]/12 py-10 sm:py-12 px-5 sm:px-8 md:px-12 bg-[#F3EDE2]/60 dark:bg-[#171D18]/85">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <span className="font-serif text-2xl text-[#1D221E] dark:text-[#F3EFEA]">
              Beatriz Alcaças
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-olive/18 text-oliveDark dark:text-oliveBright font-medium">
              CRP 06/223068
            </span>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-wine dark:text-wineBright hover:underline inline-flex items-center gap-1.5 font-medium"
            >
              <InstagramLogo className="w-3.5 h-3.5 shrink-0" />
              <span>{INSTAGRAM_HANDLE}</span>
            </a>
          </div>
          <p className="text-xs text-[#575E55] dark:text-[#B4BDB2] font-normal">
            Atendimento Psicológico 100% Online • Este site não oferece atendimento de urgência. Em caso de crise, ligue 188 (CVV).
          </p>
        </div>

        <p className="text-xs text-[#575E55] dark:text-[#B4BDB2] font-normal">
          © 2026 Beatriz Alcaças • Psicologia Clínica
        </p>
      </div>
    </footer>
  );
}
