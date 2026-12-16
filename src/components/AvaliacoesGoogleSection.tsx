"use client";

import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";

const GOOGLE_PROFILE_URL = "https://share.google/NWuVzuTkhmfHvKPSL";

type GoogleReview = {
  rating: number;
  text: string;
  published: string;
  author: string;
  authorUrl: string;
};

type ReviewsData = {
  rating?: number;
  userRatingCount?: number;
  reviews: GoogleReview[];
};

function GoogleGIcon({ className = "w-4 h-4 shrink-0" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

export default function AvaliacoesGoogleSection() {
  const [reviewsData, setReviewsData] = useState<ReviewsData | null>(null);
  const [loadError, setLoadError] = useState("");
  const visibleReviews =
    reviewsData?.reviews.filter((review) => review.text.trim() && review.author.trim()) ?? [];

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/google-reviews", {
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.error || "Não foi possível carregar as avaliações.");
        }
        return result as ReviewsData;
      })
      .then(setReviewsData)
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === "AbortError") return;
        setLoadError(
          error instanceof Error ? error.message : "Não foi possível carregar as avaliações."
        );
      });

    return () => controller.abort();
  }, []);

  return (
    <section
      id="avaliacoes"
      className="py-18 sm:py-22 md:py-28 px-5 sm:px-8 md:px-12 bg-[#F3EDE2]/80 dark:bg-[#171D18] border-y border-[#1D221E]/10 dark:border-[#F3EFEA]/10"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12 reveal-up">
          <div className="max-w-2xl">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-wine dark:text-wineBright font-semibold block mb-3">
              05 — Avaliações no Google
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#1D221E] dark:text-[#F3EFEA] font-normal leading-tight">
              Relatos de quem já caminhou comigo
            </h2>
            {reviewsData && (
              <div className="flex flex-wrap items-center gap-2.5 mt-4 text-sm">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FBF7F0] dark:bg-[#101411] border border-[#1D221E]/12 dark:border-[#F3EFEA]/12 font-medium text-[#1D221E] dark:text-[#F3EFEA]">
                  <GoogleGIcon />
                  <span>{reviewsData.rating?.toFixed(1) ?? "—"}</span>
                  <span
                    className="text-amber-400 tracking-tight"
                    aria-label={`Média de ${reviewsData.rating?.toFixed(1) ?? "avaliação não disponível"} de 5`}
                  >
                    {Array.from({ length: 5 }, (_, index) => (
                      <span key={index}>
                        {index < Math.round(reviewsData.rating ?? 0) ? "★" : "☆"}
                      </span>
                    ))}
                  </span>
                  <span className="text-[#575E55] dark:text-[#B4BDB2]">
                    ({reviewsData.userRatingCount ?? 0})
                  </span>
                </span>
              </div>
            )}
          </div>

          <a
            href={GOOGLE_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#FBF7F0] dark:bg-[#101411] border border-[#1D221E]/15 dark:border-[#F3EFEA]/15 hover:border-wineBright text-xs font-medium text-[#1D221E] dark:text-[#F3EFEA] transition-colors self-start"
          >
            <span>Ver perfil no Google</span>
            <ExternalLink className="w-3.5 h-3.5 text-wine dark:text-wineBright" />
          </a>
        </div>

        {visibleReviews.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {visibleReviews.map((review, index) => (
              <article
                key={`${review.author}-${index}`}
                className="rounded-3xl bg-[#FBF7F0] dark:bg-[#1F2721] border border-[#1D221E]/10 dark:border-[#F3EFEA]/10 p-6 sm:p-7 flex flex-col justify-between shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className="text-amber-400 text-sm tracking-wider"
                      aria-label={`${review.rating} de 5 estrelas`}
                    >
                      {Array.from({ length: 5 }, (_, starIndex) => (
                        <span key={starIndex}>
                          {starIndex < Math.round(review.rating) ? "★" : "☆"}
                        </span>
                      ))}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold bg-[#F3EDE2] dark:bg-[#101411] text-[#575E55] dark:text-[#B4BDB2] border border-[#1D221E]/10 dark:border-[#F3EFEA]/10">
                      <GoogleGIcon className="w-3 h-3 shrink-0" />
                      Google
                    </span>
                  </div>
                  <p className="text-[15px] text-[#1D221E] dark:text-[#F3EFEA] leading-relaxed font-normal">
                    “{review.text}”
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#1D221E]/8 dark:border-[#F3EFEA]/8 flex items-center justify-between gap-3 text-xs">
                  {review.authorUrl ? (
                    <a
                      href={review.authorUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#1D221E] dark:text-[#F3EFEA] hover:underline"
                    >
                      {review.author}
                    </a>
                  ) : (
                    <span className="font-medium text-[#1D221E] dark:text-[#F3EFEA]">
                      {review.author}
                    </span>
                  )}
                  <span className="text-[#575E55] dark:text-[#B4BDB2] text-right">
                    {review.published}
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-2xl bg-[#FBF7F0] dark:bg-[#1F2721] border border-[#1D221E]/10 dark:border-[#F3EFEA]/10 p-5 text-[15px] text-[#575E55] dark:text-[#B4BDB2]">
            {loadError ||
              (reviewsData
                ? "O Google não retornou avaliações em texto para exibir."
                : "Carregando avaliações reais do Google…")}
          </p>
        )}

        <p className="mt-8 text-xs text-[#575E55] dark:text-[#B4BDB2] text-center max-w-2xl mx-auto font-normal">
          Avaliações fornecidas pelo Google. Acesse o perfil para ver todos os relatos.
        </p>
      </div>
    </section>
  );
}
