// Выбор посетителя в плашке cookies (CookieBanner).
// На запуск Яндекс Метрики не влияет: счётчик стоит в <head>, см. src/lib/metrika.ts.

export type Consent = "accepted" | "declined";

/** Ключ в localStorage, где хранится выбор посетителя */
export const CONSENT_KEY = "g17-cookie-consent";
/** Событие на window: выбор изменился (detail - новый выбор) */
export const CONSENT_EVENT = "g17:consent";
/** Событие на window: открыть плашку заново («Настройки cookies» в подвале) */
export const CONSENT_OPEN_EVENT = "g17:consent-open";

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

/** Сохраняет выбор и сообщает о нём плашке */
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
