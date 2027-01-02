import type { Metadata } from "next";
import { headers } from "next/headers";
import { WelcomeFlow } from "@/components/auth/WelcomeFlow";
import { detectLocale } from "@/lib/i18n/request-locale";

export const metadata: Metadata = { title: "Welcome" };

export default async function WelcomePage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const [params, requestHeaders] = await Promise.all([searchParams, headers()]);
  const initialLocale = detectLocale(params.lang, requestHeaders.get("accept-language"));
  return <WelcomeFlow initialLocale={initialLocale} />;
}
