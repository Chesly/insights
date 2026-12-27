import test from "node:test";
import assert from "node:assert/strict";
import { articleUrl, authorEntityId } from "../src/lib/article-identity.ts";
const base = "https://insights.chesly.tech";
test("canonical article path matches all public sections", () => {
  for (const section of ["how-to", "coffee", "insights"]) {
    assert.equal(articleUrl(base, { section, slug: "sample" }), `${base}/${section}/sample`);
  }
  assert.equal(articleUrl(base, { slug: "sample" }), base + "/insights/sample");
});
test("founder ID is shared, other authors keep distinct identities", () => {
  assert.equal(authorEntityId(base, "chesly-silaule"), "https://chesly.tech/#chesly-silaule");
  assert.equal(authorEntityId(base, "guest-author"), base + "/author/guest-author/#person");
});
