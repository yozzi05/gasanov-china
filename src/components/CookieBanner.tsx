"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { site } from "@/content/site";
import { closeNotice, isNoticeClosed, subscribeNotice } from "@/lib/cookieNotice";

// Уведомление о cookies и Яндекс Метрике. Показывается, пока посетитель не нажал «Понятно».
// На сервере неизвестно, закрывали ли его, - в статический HTML не выводим.
export function CookieBanner() {
  const closed = useSyncExternalStore(subscribeNotice, isNoticeClosed, () => true);
  if (closed) return null;
  const { cookieBanner: t, footer } = site;

  return (
    <div className="cookie-banner" role="region" aria-label="Уведомление о cookies">
      <p className="cookie-banner__text">
        {t.text}{" "}
        <Link href={footer.policy.href} className="cookie-banner__link">
          {t.policy}
        </Link>
      </p>
      <div className="cookie-banner__actions">
        <button type="button" className="ink-btn" data-variant="paper" onClick={closeNotice}>
          <span className="ink-btn__fill" aria-hidden />
          <span className="ink-btn__label">{t.close}</span>
          <span className="ink-btn__label ink-btn__label--hover" aria-hidden>
            {t.close}
          </span>
        </button>
      </div>
    </div>
  );
}
