// Цели Метрики: каждая ссылка сайта попадает в свою цель. Запуск: npm test
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { site, whatsappLink } from "../content/site";
import { buildRequestText } from "./calcTariff";
import { METRIKA_GOALS } from "./metrika";

function goalFor(href: string): unknown[][] {
  const calls: unknown[][] = [];
  let onClick: (e: unknown) => void = () => {};
  vm.runInNewContext(METRIKA_GOALS, {
    document: { addEventListener: (_: string, fn: typeof onClick) => (onClick = fn) },
    ym: (...args: unknown[]) => calls.push(args),
  });
  onClick({ target: { closest: () => ({ href }) } });
  return calls;
}

describe("цели Метрики", () => {
  const calcText = buildRequestText({ categoryLabel: "Одежда", weight: 100, volume: 1, result: { status: "empty" } as never });
  const cases: [string, string, string | null][] = [
    ["курс, WhatsApp", site.rate.whatsapp, "fix_rate"],
    ["курс, Telegram", site.rate.telegram, "fix_rate"],
    ["калькулятор", whatsappLink(calcText), "calc_request"],
    ["WhatsApp Заура", whatsappLink(), "click_whatsapp"],
    ["Telegram Заура", site.contacts.telegram, "click_telegram"],
    ["телефон", site.contacts.phoneHref, "click_phone"],
    ["канал с курсом", site.contacts.telegramChannel, null],
    ["Telegram разработчика", site.footer.developer.telegram.href, null],
  ];
  for (const [name, href, goal] of cases)
    it(`${name} - ${goal ?? "без цели"}`, () => {
      assert.deepEqual(goalFor(href), goal ? [[115223617, "reachGoal", goal]] : []);
    });
});
