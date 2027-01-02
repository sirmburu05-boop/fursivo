import type { ReactNode } from "react";
import { Brand } from "./Brand";
import type { Locale } from "@/lib/i18n/messages";
import { getMessages } from "@/lib/i18n/messages";

export function AuthLayout({ children, locale = "en", step }: { children: ReactNode; locale?: Locale; step: 1 | 2 }) {
  const t = getMessages(locale);
  const asideHeading = locale === "sw"
    ? "Kazi iendane na maisha yako."
    : locale === "fr"
      ? "Le travail doit s’adapter à votre vie."
      : "Work should fit real life.";
  const asideIntro = locale === "sw"
    ? "Pata fursa za kazi za kidijitali, elewa kazi kabla ya kuanza na fuatilia maendeleo yako."
    : locale === "fr"
      ? "Découvrez des opportunités numériques, comprenez les missions avant de commencer et suivez votre progression."
      : "Find practical digital opportunities, understand the work before you begin, and keep your progress in view.";

  return (
    <main className="auth-shell">
      <aside className="auth-aside">
        <Brand inverse />
        <div className="aside-copy">
          <div className="aside-rule" />
          <p className="aside-kicker">{t.stepOne}</p>
          <h2>{asideHeading}</h2>
          <p>{asideIntro}</p>
        </div>
        <div className="aside-foot">
          <span>© {new Date().getFullYear()} FURSIVO</span>
          <span>Work from anywhere. Earn through opportunity.</span>
        </div>
      </aside>
      <section className="auth-main">
        <header className="auth-topbar">
          <div className="mobile-brand"><Brand /></div>
          <div className="stepper" aria-label={locale === "fr" ? "Étape" : locale === "sw" ? "Hatua" : "Step"}>
            <span className={step === 1 ? "current" : ""}>01</span>
            <span className="stepper-line" />
            <span className={step === 2 ? "current" : ""}>02</span>
          </div>
        </header>
        <div className="auth-content-wrap"><div className="auth-content">{children}</div></div>
        <footer className="auth-foot">{t.previewNotice}</footer>
      </section>
    </main>
  );
}
