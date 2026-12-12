import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { resolveLang } from "./lang";
import { pricingDict } from "./pricing";

describe("language preference", () => {
  test("keeps a saved Japanese choice whatever the browser language is", () => {
    assert.equal(resolveLang("ja", "en-US"), "ja");
  });
  test("selects Japanese for a Japanese browser when nothing is saved", () => {
    assert.equal(resolveLang(null, "ja-JP"), "ja");
  });
  test("keeps Chinese and English behaviour", () => {
    assert.equal(resolveLang(null, "zh-CN"), "zh");
    assert.equal(resolveLang("en", "ja"), "en");
    assert.equal(resolveLang("fr", "de-DE"), "en");
  });
});

describe("Japanese pricing", () => {
  const products = (lang: "en" | "ja") =>
    pricingDict[lang].tiers.map((t) => [t.id, t.priceId, t.id === "demo" ? "" : t.price]);
  test("keeps the same products and USD prices as English", () => {
    assert.deepEqual(products("ja"), products("en"));
    assert.deepEqual(pricingDict.ja.tiers.slice(1).map((t) => t.price), ["$1,000", "$3,000"]);
  });
});
