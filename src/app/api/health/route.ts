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
      version: process.env.npm_package_version ?? "0.1.0",
      backendConfigured,
      environment: process.env.VERCEL_ENV ?? process.env.NODE_ENV ?? "unknown",
      timestamp: new Date().toISOString(),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
