import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      application: "FURSIVO",
      supportedLanguages: [
        { code: "en", label: "English" },
        { code: "sw", label: "Kiswahili" },
        { code: "fr", label: "Français" },
      ],
      registrationEnabled:
        process.env.FURSIVO_STAGING_SIGNUPS_ENABLED === "true" &&
        process.env.VERCEL_ENV !== "production",
      publicLandingPage: "deferred",
    },
    { headers: { "Cache-Control": "public, max-age=60, stale-while-revalidate=300" } }
  );
}
