import { test } from "node:test";
import assert from "node:assert/strict";
import { cycleTheme } from "./theme.ts";

test("cycleTheme advances light → dark → system → light", () => {
  assert.equal(cycleTheme("light"), "dark");
  assert.equal(cycleTheme("dark"), "system");
  assert.equal(cycleTheme("system"), "light");
});
