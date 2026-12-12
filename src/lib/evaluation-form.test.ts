import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { buildEvaluationPayload } from "./evaluation-form";

const base = {
  name: " Jane Kaplan ",
  email: "jane@factory.com",
  interest: "Technical" as const,
  company: "Precision Metal Works",
  application: "Bin Picking",
  notes: "Shiny parts",
};

describe("evaluation request → Google Form", () => {
  test("fills the four Google Form questions", () => {
    const p = buildEvaluationPayload(base);
    assert.equal(p.get("entry.1154732239"), "jane@factory.com");
    assert.equal(p.get("entry.106118704"), "Jane Kaplan");
    assert.equal(p.get("entry.575403791"), "Technical");
    assert.equal(
      p.get("entry.621295887"),
      "Company: Precision Metal Works\nApplication: Bin Picking\nShiny parts",
    );
  });

  test("rejects an invalid email", () => {
    assert.throws(() => buildEvaluationPayload({ ...base, email: "nope" }));
  });
});
