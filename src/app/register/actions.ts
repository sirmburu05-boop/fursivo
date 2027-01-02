"use server";

import { parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js";
import { createClient } from "@/lib/supabase/server";
import { getMessages, isLocale, type Locale } from "@/lib/i18n/messages";

export type RegisterResult = { ok: boolean; message: string };

export async function registerWithEmail(formData: FormData): Promise<RegisterResult> {
  const localeValue = String(formData.get("locale") ?? "en");
  const locale: Locale = isLocale(localeValue) ? localeValue : "en";
  const t = getMessages(locale);

  const username = String(formData.get("username") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const countryCode = String(formData.get("countryCode") ?? "").trim().toUpperCase();
  const phoneInput = String(formData.get("phone") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const passwordConfirmation = String(formData.get("passwordConfirmation") ?? "");
  const consentAccepted = String(formData.get("consentAccepted") ?? "") === "true";

  if (!consentAccepted) return { ok: false, message: t.consentRequired };
  if (!/^[A-Za-z0-9_-]{3,20}$/.test(username)) return { ok: false, message: t.usernameError };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, message: t.emailError };
  if (!/^[A-Z]{2}$/.test(countryCode)) return { ok: false, message: t.countryError };
  if (password.length < 8) return { ok: false, message: t.passwordError };
  if (password !== passwordConfirmation) return { ok: false, message: t.passwordMismatch };

  const parsedPhone = parsePhoneNumberFromString(phoneInput, countryCode as CountryCode);
  if (!parsedPhone || !parsedPhone.isPossible() || parsedPhone.country !== countryCode) {
    return { ok: false, message: t.phoneError };
  }

  // This gate permits test accounts only on non-production deployments.
  // Production sign-up remains disabled until complete legal documents are approved.
  const previewSignupsEnabled = process.env.FURSIVO_STAGING_SIGNUPS_ENABLED === "true";
  const isProductionDeployment = process.env.VERCEL_ENV === "production";
  if (!previewSignupsEnabled || isProductionDeployment) {
    return { ok: false, message: t.signupDisabled };
  }

  // Vercel injects VERCEL_URL for each deployment. In Preview, use the
  // current deployment host so confirmation links return to the same preview.
  const previewUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null;
  const siteUrl = process.env.VERCEL_ENV === "production"
    ? process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
    : previewUrl || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  let supabase;
  try {
    supabase = await createClient();
  } catch {
    return { ok: false, message: t.notConfigured };
  }

  const now = new Date().toISOString();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: new URL("/auth/confirm?next=/dashboard", siteUrl).toString(),
      data: {
        username,
        country_code: countryCode,
        phone_e164: parsedPhone.number,
        phone_verified_at: null,
        preferred_language: locale,
        terms_accepted: true,
        terms_version: "draft-v0.1-not-for-production",
        terms_accepted_at: now,
        privacy_acknowledged: true,
        privacy_notice_version: "draft-v0.1-not-for-production",
        privacy_acknowledged_at: now,
      },
    },
  });

  if (error) {
    // Avoid exposing raw provider errors or account-existence details.
    return { ok: false, message: t.genericError };
  }

  return { ok: true, message: t.signupSuccess };
}
