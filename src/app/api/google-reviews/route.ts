import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type GoogleReview = {
  rating?: number;
  text?: { text?: string };
  relativePublishTimeDescription?: string;
  authorAttribution?: {
    displayName?: string;
    uri?: string;
  };
};

type GooglePlaceDetails = {
  rating?: number;
  userRatingCount?: number;
  reviews?: GoogleReview[];
};

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    return NextResponse.json(
      {
        error:
          "As avaliações estão indisponíveis no momento. Use o botão acima para consultar o perfil no Google.",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "rating,userRatingCount,reviews",
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      console.error("Google Places API request failed:", response.status);
      return NextResponse.json(
        { error: "Não foi possível carregar as avaliações do Google agora." },
        { status: 502, headers: { "Cache-Control": "no-store" } }
      );
    }

    const place = (await response.json()) as GooglePlaceDetails;
    return NextResponse.json(
      {
        rating: place.rating,
        userRatingCount: place.userRatingCount,
        reviews: (place.reviews ?? []).map((review) => ({
          rating: review.rating ?? 0,
          text: review.text?.text ?? "",
          published: review.relativePublishTimeDescription ?? "",
          author: review.authorAttribution?.displayName ?? "Pessoa avaliadora",
          authorUrl: review.authorAttribution?.uri ?? "",
        })),
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("Unable to reach Google Places API:", error);
    return NextResponse.json(
      { error: "Não foi possível carregar as avaliações do Google agora." },
      { status: 502, headers: { "Cache-Control": "no-store" } }
    );
  }
}
