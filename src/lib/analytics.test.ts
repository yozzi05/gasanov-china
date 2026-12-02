// Тесты хелпера аналитики. Запуск: npm test
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { goal, isMetrikaHost, metrikaSnippet } from "./analytics";

describe("isMetrikaHost", () => {
  it("боевой домен - да", () => {
    assert.equal(isMetrikaHost("g17cargo.ru"), true);
    assert.equal(isMetrikaHost("www.g17cargo.ru"), true);
  });
  it("localhost и предпросмотры - нет", () => {
    assert.equal(isMetrikaHost("localhost"), false);
    assert.equal(isMetrikaHost("127.0.0.1"), false);
    assert.equal(isMetrikaHost("yozzi05.github.io"), false);
    assert.equal(isMetrikaHost("g17cargo.ru.evil.com"), false);
  });
});

describe("goal", () => {
  it("без счётчика молча ничего не делает", () => {
    assert.doesNotThrow(() => goal("test"));
  });
  it("со счётчиком вызывает reachGoal с номером счётчика", () => {
    const calls: unknown[][] = [];
    const g = globalThis as unknown as { window?: unknown };
    g.window = { ym: (...args: unknown[]) => calls.push(args) };
    try {
      goal("calc_send", { plan: "consolidated" });
    } finally {
      delete g.window;
    }
    assert.deepEqual(calls, [[114831267, "reachGoal", "calc_send", { plan: "consolidated" }]]);
  });
});

describe("metrikaSnippet", () => {
  it("включает все параметры счётчика", () => {
    const s = metrikaSnippet();
    for (const p of ["114831267", "clickmap:true", "trackLinks:true", "accurateTrackBounce:true", "webvisor:true", "trackHash:true"])
      assert.ok(s.includes(p), p);
  });
});
