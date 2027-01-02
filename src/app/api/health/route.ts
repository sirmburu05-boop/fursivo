import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const backendConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  );

  return NextResponse.json(
    {
      status: "ok",
      application: "fursivo",
      version: "0.1.1",
      backendConfigured,
      environment: process.env.VERCEL_ENV ?? process.env.NODE_ENV ?? "unknown",
      deploymentUrl: process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : null,
      commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? null,
      timestamp: new Date().toISOString(),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
