"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";
import { isMetrikaHost, metrikaSnippet, readConsent, subscribeConsent } from "@/lib/analytics";

// Яндекс Метрика: только на боевом домене и только после «Принять» в плашке cookies.
// Согласие, данное без перезагрузки, подключает счётчик сразу.
const allowed = () => isMetrikaHost(location.hostname) && readConsent() === "accepted";

export function Metrika() {
  // на сервере (при сборке) счётчика нет никогда
  const on = useSyncExternalStore(subscribeConsent, allowed, () => false);
  if (!on) return null;
  return (
    <Script id="yandex-metrika" strategy="afterInteractive">
      {metrikaSnippet()}
    </Script>
  );
}
