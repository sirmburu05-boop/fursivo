"use client";

import { useEffect, useState } from "react";
import { AuthLayout } from "./AuthLayout";
import { getMessages, isLocale, type Locale } from "@/lib/i18n/messages";

function detectBrowserLocale(): Locale {
  if (typeof navigator === "undefined") return "en";
  const value = navigator.language.toLowerCase();
  if (value.startsWith("sw")) return "sw";
  if (value.startsWith("fr")) return "fr";
  return "en";
}

export function WelcomeFlow() {
  const [locale, setLocale] = useState<Locale>("en");
  const [ready, setReady] = useState(false);
  const t = getMessages(locale);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const queryLocale = params.get("lang");
    const savedLocale = window.localStorage.getItem("fursivo.locale");
    const initial = isLocale(queryLocale) ? queryLocale : isLocale(savedLocale) ? savedLocale : detectBrowserLocale();
    setLocale(initial);
    setReady(true);
  }, []);

  function continueToDetails() {
    window.localStorage.setItem("fursivo.locale", locale);
    window.sessionStorage.setItem("fursivo.consent.accepted", "true");
    window.location.assign("/register?lang=" + locale);
  }

  return (
    <AuthLayout locale={locale} step={1}>
      <div className="auth-intro">
        <p className="eyebrow">{t.stepOne} · 01 / 02</p>
        <h1>{t.welcome}</h1>
        <p>{t.intro}</p>
      </div>
      <section className="policy-panel" aria-label={t.terms}>
        <p className="policy-copy">
          {t.readLead}{" "}
          <a className="text-link" href={"/legal/privacy?lang=" + locale}>{t.privacy}</a>
          {" "}{t.and}{" "}
          <a className="text-link" href={"/legal/terms?lang=" + locale}>{t.terms}</a>
          . {t.consent}
        </p>
        <div className="language-control">
          <label className="field-label" htmlFor="welcome-language">{t.chooseLanguage}</label>
          <select id="welcome-language" className="select-control" value={locale} onChange={(event) => setLocale(event.target.value as Locale)} disabled={!ready}>
            <option value="en">English</option>
            <option value="sw">Kiswahili</option>
            <option value="fr">Français</option>
          </select>
          <span className="field-hint">{t.languageHint}</span>
        </div>
      </section>
      <button type="button" className="primary-button" onClick={continueToDetails} disabled={!ready}>
        {t.agree}<span aria-hidden="true">→</span>
      </button>
      <p className="text-foot">{t.already} <a href="/login">{t.login}</a></p>
    </AuthLayout>
  );
}
