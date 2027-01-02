"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthLayout } from "./AuthLayout";
import { getMessages, type Locale } from "@/lib/i18n/messages";

export function WelcomeFlow({ initialLocale }: { initialLocale: Locale }) {
  const router = useRouter();
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const t = getMessages(locale);

  function continueToDetails() {
    window.localStorage.setItem("fursivo.locale", locale);
    window.sessionStorage.setItem("fursivo.consent.accepted", "true");
    router.push("/register?lang=" + locale);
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
          <select id="welcome-language" className="select-control" value={locale} onChange={(event) => setLocale(event.target.value as Locale)}>
            <option value="en">English</option>
            <option value="sw">Kiswahili</option>
            <option value="fr">Français</option>
          </select>
          <span className="field-hint">{t.languageHint}</span>
        </div>
      </section>
      <button type="button" className="primary-button" onClick={continueToDetails}>
        {t.agree}<span aria-hidden="true">→</span>
      </button>
      <p className="text-foot">{t.already} <a href="/login">{t.login}</a></p>
    </AuthLayout>
  );
}
