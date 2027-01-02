import type { Metadata } from "next";
import { headers } from "next/headers";
import { LoginForm } from "@/components/auth/LoginForm";
import { detectLocale } from "@/lib/i18n/request-locale";

export const metadata: Metadata = { title: "Log in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const [params, requestHeaders] = await Promise.all([searchParams, headers()]);
  const initialLocale = detectLocale(params.lang, requestHeaders.get("accept-language"));
  return <LoginForm initialLocale={initialLocale} />;
}
