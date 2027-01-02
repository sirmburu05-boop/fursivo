"use client";

import { useEffect, useMemo, useState, useTransition, type FormEvent } from "react";
import { getCountries, getCountryCallingCode, parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js";
import { AuthLayout } from "./AuthLayout";
import { getMessages, isLocale, type Locale } from "@/lib/i18n/messages";
import { registerWithEmail } from "@/app/register/actions";

type CountryOption = { code: CountryCode; name: string; dialCode: string };

function suggestedCountry(): CountryCode {
  try {
    const region = new Intl.Locale(navigator.language).region;
    if (region && getCountries().includes(region as CountryCode)) return region as CountryCode;
  } catch {
    // If region inference is unavailable, use the Kenya default.
  }
  return "KE";
}

export function RegisterForm() {
  const [locale, setLocale] = useState<Locale>("en");
  const [countryCode, setCountryCode] = useState<CountryCode>("KE");
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [busy, startTransition] = useTransition();
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [fieldError, setFieldError] = useState("");
  const t = getMessages(locale);

  const countries = useMemo<CountryOption[]>(() => {
    const displayNames = new Intl.DisplayNames([locale], { type: "region" });
    return getCountries()
      .map((code) => ({
        code,
        name: displayNames.of(code) || code,
        dialCode: "+" + getCountryCallingCode(code),
      }))
      .sort((a, b) => a.name.localeCompare(b.name, locale));
  }, [locale]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const queryLocale = params.get("lang");
    const savedLocale = window.localStorage.getItem("fursivo.locale");
    const initialLocale = isLocale(queryLocale) ? queryLocale : isLocale(savedLocale) ? savedLocale : "en";
    setLocale(initialLocale);
    setConsentAccepted(window.sessionStorage.getItem("fursivo.consent.accepted") === "true");
    setCountryCode(suggestedCountry());
  }, []);

  const selectedCountry = countries.find((country) => country.code === countryCode);
  const phoneCode = selectedCountry?.dialCode ?? "+254";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);
    setFieldError("");

    if (!consentAccepted) {
      setFieldError(t.consentRequired);
      return;
    }

    const form = event.currentTarget;
    const data = new FormData(form);
    const phone = String(data.get("phone") ?? "");
    const parsed = parsePhoneNumberFromString(phone, countryCode);
    if (!parsed || !parsed.isPossible() || parsed.country !== countryCode) {
      setFieldError(t.phoneError);
      return;
    }

    data.set("countryCode", countryCode);
    data.set("locale", locale);
    data.set("consentAccepted", "true");
    startTransition(async () => {
      const result = await registerWithEmail(data);
      setStatus(result);
    });
  }

  return (
    <AuthLayout locale={locale} step={2}>
      <a className="back-link" href={"/welcome?lang=" + locale} onClick={() => window.sessionStorage.removeItem("fursivo.consent.accepted")}>
        <span aria-hidden="true">←</span>{t.back}
      </a>

      <div className="auth-intro">
        <p className="eyebrow">{t.stepTwo} · 02 / 02</p>
        <h1>{t.createAccount}</h1>
        <p>{t.detailsIntro}</p>
      </div>

      <form className="form-stack" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-field">
            <label className="field-label" htmlFor="username">{t.username}</label>
            <input id="username" name="username" className="input-control" autoComplete="username" minLength={3} maxLength={20} required placeholder={t.usernamePlaceholder} />
          </div>
          <div className="form-field">
            <label className="field-label" htmlFor="email">{t.email}</label>
            <input id="email" name="email" className="input-control" type="email" autoComplete="email" required placeholder={t.emailPlaceholder} />
          </div>
        </div>

        <div className="form-grid">
          <div className="form-field">
            <label className="field-label" htmlFor="country">{t.country}</label>
            <select id="country" name="country" className="select-control" value={countryCode} onChange={(event) => setCountryCode(event.target.value as CountryCode)} required>
              {countries.map((country) => <option key={country.code} value={country.code}>{country.name}</option>)}
            </select>
            <span className="field-hint">{t.countryHint}</span>
          </div>
          <div className="form-field">
            <label className="field-label" htmlFor="phone">{t.phone}</label>
            <div className="phone-combo">
              <span className="select-control phone-code" aria-label={phoneCode}>{phoneCode}</span>
              <input id="phone" name="phone" className="input-control" type="tel" autoComplete="tel-national" required placeholder={t.phonePlaceholder} />
            </div>
          </div>
        </div>

        <div className="form-grid">
          <div className="form-field">
            <label className="field-label" htmlFor="password">{t.password}</label>
            <div className="password-wrap">
              <input id="password" name="password" className="input-control" type={showPassword ? "text" : "password"} autoComplete="new-password" minLength={8} required placeholder={t.passwordPlaceholder} />
              <button type="button" className="password-toggle" onClick={() => setShowPassword((value) => !value)}>{showPassword ? t.hide : t.show}</button>
            </div>
            <span className="field-hint">{t.passwordHint}</span>
          </div>
          <div className="form-field">
            <label className="field-label" htmlFor="passwordConfirmation">{t.confirmPassword}</label>
            <div className="password-wrap">
              <input id="passwordConfirmation" name="passwordConfirmation" className="input-control" type={showConfirmation ? "text" : "password"} autoComplete="new-password" minLength={8} required placeholder={t.confirmPlaceholder} />
              <button type="button" className="password-toggle" onClick={() => setShowConfirmation((value) => !value)}>{showConfirmation ? t.hide : t.show}</button>
            </div>
          </div>
        </div>

        <input type="hidden" name="countryCode" value={countryCode} />
        <input type="hidden" name="locale" value={locale} />
        <input type="hidden" name="consentAccepted" value={consentAccepted ? "true" : "false"} />

        <div className="secure-note"><span aria-hidden="true">✓</span><span>{t.secureNote}</span></div>
        <button className="primary-button" type="submit" disabled={busy}>
          {busy ? t.signingUp : t.create}<span aria-hidden="true">→</span>
        </button>

        {fieldError && <div className="form-status error" role="alert">{fieldError}</div>}
        {status && <div className={status.ok ? "form-status success" : "form-status error"} role={status.ok ? "status" : "alert"}>{status.message}</div>}
      </form>

      <p className="text-foot">{t.already} <a href="/login">{t.login}</a></p>
    </AuthLayout>
  );
}
