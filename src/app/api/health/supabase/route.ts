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
        database: "not_checked",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  let baseUrl: URL;
  try {
    baseUrl = new URL(projectUrl);
    if (baseUrl.protocol !== "https:") throw new Error("HTTPS required");
  } catch {
    return NextResponse.json(
      {
        status: "misconfigured",
        application: "fursivo",
        supabaseAuth: "not_checked",
        database: "not_checked",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  const headers = {
    apikey: publishableKey,
    Authorization: `Bearer ${publishableKey}`,
    Accept: "application/json",
  };

  const [authResult, databaseResult] = await Promise.allSettled([
    fetch(new URL("/auth/v1/settings", baseUrl), {
      method: "GET",
      headers,
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    }),
    fetch(new URL("/rest/v1/rpc/fursivo_database_health", baseUrl), {
      method: "POST",
      headers: { ...headers, "Content-Type": "application/json" },
      body: "{}",
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    }),
  ]);

  const authResponse = authResult.status === "fulfilled" ? authResult.value : null;
  const databaseResponse = databaseResult.status === "fulfilled" ? databaseResult.value : null;

  const authOk = authResponse?.ok === true;
  let databaseOk = false;
  if (databaseResponse?.ok) {
    try {
      databaseOk = (await databaseResponse.json()) === true;
    } catch {
      databaseOk = false;
    }
  }

  const healthy = authOk && databaseOk;

  return NextResponse.json(
    {
      status: healthy ? "ok" : "degraded",
      application: "fursivo",
      supabaseAuth: authOk ? "reachable" : "unavailable",
      authHttpStatus: authResponse?.status ?? null,
      database: databaseOk ? "reachable" : "unavailable",
      databaseHttpStatus: databaseResponse?.status ?? null,
      checkedAt: new Date().toISOString(),
    },
    {
      status: healthy ? 200 : 502,
      headers: { "Cache-Control": "no-store" },
    }
  );
}
