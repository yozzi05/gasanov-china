// Яндекс Метрика и согласие на cookies.
// Номер счётчика и домен - в src/content/site.ts (analytics).
// Счётчик подключает компонент Metrika, плашку согласия показывает CookieBanner.
import { site } from "../content/site";

export type Consent = "accepted" | "declined";

/** Ключ в localStorage, где хранится выбор посетителя */
export const CONSENT_KEY = "g17-cookie-consent";
/** Событие на window: выбор изменился (detail - новый выбор) */
export const CONSENT_EVENT = "g17:consent";
/** Событие на window: открыть плашку заново («Настройки cookies» в подвале) */
export const CONSENT_OPEN_EVENT = "g17:consent-open";

type Ym = (id: number, method: string, ...args: unknown[]) => void;

/** Боевой домен (с www и без). На localhost и предпросмотрах счётчик не грузится. */
export function isMetrikaHost(hostname: string, domain: string = site.analytics.domain): boolean {
  return hostname === domain || hostname === `www.${domain}`;
}

// выбор на случай, если localStorage недоступен (приватный режим): действует до перезагрузки
let memoryConsent: Consent | null = null;

/** Сохранённый выбор или null, если посетитель ещё не выбирал */
export function readConsent(): Consent | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "accepted" || v === "declined" ? v : memoryConsent;
  } catch {
    return memoryConsent;
  }
}

/** Подписка на смену выбора (для useSyncExternalStore) */
export function subscribeConsent(onChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onChange);
  window.addEventListener("storage", onChange); // выбор в другой вкладке
  return () => {
    window.removeEventListener(CONSENT_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Сохраняет выбор и сообщает о нём счётчику и плашке */
export function saveConsent(value: Consent) {
  memoryConsent = value;
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // приватный режим или запрет хранилища - выбор действует до перезагрузки
  }
  window.dispatchEvent(new CustomEvent<Consent>(CONSENT_EVENT, { detail: value }));
}

/** Открыть плашку согласия ещё раз */
export function openConsent() {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}

/**
 * Цель Метрики. Молча ничего не делает, если счётчик не загружен
 * (нет согласия, не боевой домен, блокировщик рекламы, серверная сборка).
 */
export function goal(name: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const ym = (window as unknown as { ym?: Ym }).ym;
  if (typeof ym !== "function") return;
  try {
    ym(site.analytics.metrikaId, "reachGoal", name, params);
  } catch {
    // ошибки счётчика не должны ломать сайт
  }
}

/** Код подключения счётчика (официальный сниппет Метрики) */
export function metrikaSnippet(id: number = site.analytics.metrikaId) {
  return `(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
m[i].l=1*new Date();
for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
ym(${id}, "init", {clickmap:true, trackLinks:true, accurateTrackBounce:true, webvisor:true, trackHash:true});`;
}
