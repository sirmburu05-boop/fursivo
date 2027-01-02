import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const projectUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!projectUrl || !publishableKey) {
    return NextResponse.json(
      {
        status: "not_configured",
        application: "fursivo",
        supabaseAuth: "not_checked",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  let authEndpoint: URL;
  try {
    authEndpoint = new URL("/auth/v1/settings", projectUrl);
    if (authEndpoint.protocol !== "https:") {
      throw new Error("Supabase endpoint must use HTTPS");
    }
  } catch {
    return NextResponse.json(
      {
        status: "misconfigured",
        application: "fursivo",
        supabaseAuth: "not_checked",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const response = await fetch(authEndpoint, {
      method: "GET",
      headers: {
        apikey: publishableKey,
        Accept: "application/json",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          status: "degraded",
          application: "fursivo",
          supabaseAuth: "unavailable",
          authHttpStatus: response.status,
        },
        { status: 502, headers: { "Cache-Control": "no-store" } }
      );
    }

    return NextResponse.json(
      {
        status: "ok",
        application: "fursivo",
        supabaseAuth: "reachable",
        authHttpStatus: response.status,
        checkedAt: new Date().toISOString(),
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      {
        status: "degraded",
        application: "fursivo",
        supabaseAuth: "unreachable",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
