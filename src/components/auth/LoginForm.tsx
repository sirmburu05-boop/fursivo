"use client";

import { useState, useTransition, type FormEvent } from "react";
import { AuthLayout } from "./AuthLayout";
import { getMessages, type Locale } from "@/lib/i18n/messages";
import { loginWithEmail } from "@/app/login/actions";

export function LoginForm({ initialLocale }: { initialLocale: Locale }) {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, startTransition] = useTransition();
  const t = getMessages(initialLocale);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const data = new FormData(event.currentTarget);
    data.set("locale", initialLocale);
    startTransition(async () => {
      const result = await loginWithEmail(data);
      if (!result.ok) setError(result.message || t.loginError);
    });
  }

  return (
    <AuthLayout locale={initialLocale} step={1}>
      <div className="auth-intro">
        <p className="eyebrow">FURSIVO</p>
        <h1>{t.loginTitle}</h1>
        <p>{t.loginIntro}</p>
      </div>
      <form className="form-stack" onSubmit={submit}>
        <div className="form-field">
          <label className="field-label" htmlFor="email">{t.email}</label>
          <input className="input-control" id="email" name="email" type="email" autoComplete="email" required placeholder={t.emailPlaceholder} />
        </div>
        <div className="form-field">
          <label className="field-label" htmlFor="password">{t.password}</label>
          <div className="password-wrap">
            <input className="input-control" id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" required />
            <button type="button" className="password-toggle" onClick={() => setShowPassword((value) => !value)}>{showPassword ? t.hide : t.show}</button>
          </div>
        </div>
        <button type="submit" className="primary-button" disabled={busy}>{busy ? t.loggingIn : t.loginButton}<span aria-hidden="true">→</span></button>
        {error && <div className="form-status error" role="alert">{error}</div>}
      </form>
      <p className="text-foot">{t.already} <a href={"/welcome?lang=" + initialLocale}>{t.create}</a></p>
    </AuthLayout>
  );
}
