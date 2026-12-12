import { test } from "node:test";
import assert from "node:assert/strict";
import { pricingDict } from "./pricing";
import { LANGS, type Lang } from "./lang";

const freePrices: Record<Lang, string> = { en: "Free", zh: "免费", ja: "無料" };

for (const lang of LANGS) {
  test(`${lang}: educational software is free and opens Download without checkout`, () => {
    const tier = pricingDict[lang].tiers[0];
    assert.ok(tier);
    assert.equal(tier.id, "demo");
    assert.equal(tier.href, "/download");
    assert.equal(tier.priceId, undefined);
    assert.equal(tier.price, freePrices[lang]);
  });
  test(`${lang}: support option displays USD 3,000 and opens Download without checkout`, () => {
    const tier = pricingDict[lang].tiers.find((item) => item.id === "perpetual");
    assert.ok(tier);
    assert.equal(tier.price, "$3,000");
    assert.equal(tier.href, "/download");
    assert.equal(tier.priceId, undefined);
  });
  test(`${lang}: middle Perpetual option keeps the copied price and direct download access`, () => {
    const tier = pricingDict[lang].tiers[1];
    assert.ok(tier);
    assert.equal(tier.id, "perpetual-standard");
    assert.equal(tier.price, "$3,000");
    assert.equal(tier.href, "/download");
    assert.equal(tier.priceId, undefined);
  });
}