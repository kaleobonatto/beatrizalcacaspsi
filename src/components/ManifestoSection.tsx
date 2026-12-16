"use client";

const MANIFESTO_TEXT =
  "Na perspectiva fenomenológico-existencial, você é compreendido para além de diagnósticos e rótulos. Sua história, suas relações, escolhas e experiências constituem uma maneira singular de existir no mundo. Na terapia online, construímos um espaço de acolhimento, escuta e diálogo genuíno, no qual você pode olhar para suas vivências, compreender os sentidos que atribui a elas e explorar outras possibilidades de ser e estar no mundo.";

const WINE_WORDS = ["fenomenológico-existencial,", "singular", "vivências,", "possibilidades"];
const OLIVE_WORDS = ["diagnósticos", "rótulos.", "acolhimento,", "escuta", "diálogo", "sentidos"];

export default function ManifestoSection({
  manifestoRef,
  litCount,
}: {
  manifestoRef: React.RefObject<HTMLParagraphElement | null>;
  litCount: number;
}) {
  const words = MANIFESTO_TEXT.split(/\s+/);

  return (
    <section
      id="abordagem"
      className="py-20 sm:py-24 md:py-32 px-5 sm:px-8 md:px-12 border-t border-[#1D221E]/10 dark:border-[#F3EFEA]/10"
    >
      <div className="max-w-4xl mx-auto text-center">
        <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-oliveDark dark:text-oliveBright font-semibold block mb-6 sm:mb-8">
          01 — Abordagem Fenomenológico-Existencial &amp; Humanista
        </span>

        <p
          ref={manifestoRef}
          id="manifesto-text"
          className="font-serif text-[26px] sm:text-4xl md:text-[44px] leading-[1.34] font-normal text-[#1D221E] dark:text-[#F3EFEA]"
        >
          {words.map((word, idx) => {
            const clean = word.toLowerCase();
            let accentClass = "";
            if (WINE_WORDS.includes(clean)) accentClass = "text-wine dark:text-wineBright italic";
            if (OLIVE_WORDS.includes(clean)) accentClass = "text-oliveDark dark:text-oliveBright";

            return (
              <span key={idx}>
                <span className={`manifesto-word ${accentClass} ${idx <= litCount ? "is-lit" : ""}`}>
                  {word}
                </span>{" "}
              </span>
            );
          })}
        </p>

        <div className="mt-10 sm:mt-12 flex justify-center" aria-hidden="true">
          <div className="w-px h-12 sm:h-14 bg-gradient-to-b from-wineBright to-transparent" />
        </div>
      </div>
    </section>
  );
}
