"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type LoginResult = { ok: boolean; message?: string };

export async function loginWithEmail(formData: FormData): Promise<LoginResult> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const locale = String(formData.get("locale") ?? "en");

  if (!email || !password) {
    return { ok: false, message: "Enter your email and password." };
  }

  let supabase;
  try {
    supabase = await createClient();
  } catch {
    return { ok: false, message: "FURSIVO backend configuration is not complete yet." };
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return {
      ok: false,
      message: locale === "fr"
        ? "Connexion impossible. Vérifiez vos informations et réessayez."
        : locale === "sw"
          ? "Hatukuweza kukuingiza. Kagua taarifa zako kisha ujaribu tena."
          : "We could not sign you in. Check your details and try again.",
    };
  }

  redirect("/dashboard");
}
