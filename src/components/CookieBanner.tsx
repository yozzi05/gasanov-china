"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { site } from "@/content/site";
import { CONSENT_OPEN_EVENT, openConsent, readConsent, saveConsent, subscribeConsent, type Consent } from "@/lib/analytics";

// на сервере выбор неизвестен - плашку в статический HTML не выводим
const noChoice = () => readConsent() === null;

// Плашка согласия на cookies и Яндекс Метрику. Показывается, пока посетитель не выбрал,
// и снова - по ссылке «Настройки cookies» в подвале.
export function CookieBanner() {
  const firstVisit = useSyncExternalStore(subscribeConsent, noChoice, () => false);
  // открыта заново через «Настройки cookies»
  const [reopened, setReopened] = useState(false);
  const { cookieBanner: t, footer } = site;

  useEffect(() => {
    const reopen = () => setReopened(true);
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  if (!firstVisit && !reopened) return null;

  const choose = (value: Consent) => {
    saveConsent(value);
    setReopened(false);
  };

  return (
    <div className="cookie-banner" role="region" aria-label="Согласие на cookies">
      <p className="cookie-banner__text">
        {t.text}{" "}
        <Link href={footer.policy.href} className="cookie-banner__link">
          {t.policy}
        </Link>
      </p>
      <div className="cookie-banner__actions">
        <button type="button" className="ink-btn" data-variant="paper" onClick={() => choose("accepted")}>
          <span className="ink-btn__fill" aria-hidden />
          <span className="ink-btn__label">{t.accept}</span>
          <span className="ink-btn__label ink-btn__label--hover" aria-hidden>
            {t.accept}
          </span>
        </button>
        <button type="button" className="ink-btn" data-variant="outline" onClick={() => choose("declined")}>
          <span className="ink-btn__fill" aria-hidden />
          <span className="ink-btn__label">{t.decline}</span>
          <span className="ink-btn__label ink-btn__label--hover" aria-hidden>
            {t.decline}
          </span>
        </button>
      </div>
    </div>
  );
}

/** Ссылка «Настройки cookies» в подвале: открывает плашку заново */
export function CookieSettingsLink({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="button"
      className="footer__cookie-settings"
      onClick={openConsent}
    >
      {children}
    </button>
  );
}
