import type { Metadata } from "next";
import { headers } from "next/headers";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { detectCountry, detectLocale } from "@/lib/i18n/request-locale";

export const metadata: Metadata = { title: "Create account" };

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const [params, requestHeaders] = await Promise.all([searchParams, headers()]);
  const initialLocale = detectLocale(params.lang, requestHeaders.get("accept-language"));
  const initialCountryCode = detectCountry(
    requestHeaders.get("x-vercel-ip-country"),
    requestHeaders.get("accept-language"),
  );
  return <RegisterForm initialLocale={initialLocale} initialCountryCode={initialCountryCode} />;
}
