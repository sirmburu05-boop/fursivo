import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";

const allowedNextPaths = new Set(["/dashboard", "/login"]);

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type");
  const requestedNext = url.searchParams.get("next") ?? "/dashboard";
  const nextPath = allowedNextPaths.has(requestedNext) ? requestedNext : "/dashboard";

  if (!tokenHash || !type) {
    return NextResponse.redirect(new URL("/login?confirmation=missing", request.url));
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type: type as EmailOtpType,
    });

    if (error) {
      return NextResponse.redirect(new URL("/login?confirmation=failed", request.url));
    }

    return NextResponse.redirect(new URL(nextPath, request.url));
  } catch {
    return NextResponse.redirect(new URL("/login?confirmation=unavailable", request.url));
  }
}
