// Уведомление о cookies: помним, что посетитель его закрыл.
// На запуск Яндекс Метрики не влияет: счётчик стоит в <head>, см. src/lib/metrika.ts.

// Ключ новый: прежний (g17-cookie-consent) хранил «Принять/Отклонить», и тем,
// кто тогда выбирал, нужно один раз показать новое уведомление.
const NOTICE_KEY = "g17-cookie-notice";
const NOTICE_EVENT = "g17:cookie-notice";

// на случай, если localStorage недоступен (приватный режим): действует до перезагрузки
let closedInMemory = false;

/** Посетитель уже закрыл уведомление */
export function isNoticeClosed(): boolean {
  try {
    return closedInMemory || localStorage.getItem(NOTICE_KEY) === "closed";
  } catch {
    return closedInMemory;
  }
}

/** Подписка на закрытие (для useSyncExternalStore) */
export function subscribeNotice(onChange: () => void) {
  window.addEventListener(NOTICE_EVENT, onChange);
  window.addEventListener("storage", onChange); // закрыли в другой вкладке
  return () => {
    window.removeEventListener(NOTICE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** «Понятно»: закрыть и больше не показывать */
export function closeNotice() {
  closedInMemory = true;
  try {
    localStorage.setItem(NOTICE_KEY, "closed");
  } catch {
    // хранилище недоступно - закрыто до перезагрузки
  }
  window.dispatchEvent(new Event(NOTICE_EVENT));
}
