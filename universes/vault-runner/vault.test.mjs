import test from "node:test";
import assert from "node:assert/strict";
import { SHIMMY, statTotal, flipOutcome, bank } from "./vault.mjs";

test("Shimmy totals 49 on the 1-to-10 scale, no stat at 10", () => {
  assert.equal(statTotal(SHIMMY), 49);
  assert.ok(Object.values(SHIMMY.stats).every((n) => n >= 1 && n <= 9));
});

test("card flip bands match the stat sheet", () => {
  assert.equal(flipOutcome(0.1).result, "dud");
  assert.equal(flipOutcome(0.5).result, "common");
  assert.equal(flipOutcome(0.8).result, "gem");
  assert.equal(flipOutcome(0.99).result, "real-1-of-1");
});

test("pity timer: third flip after two duds cannot dud", () => {
  const out = flipOutcome(0.05, { dudsInARow: 2 });
  assert.notEqual(out.result, "dud");
});

test("real 1-of-1 cannot land twice in a row", () => {
  const out = flipOutcome(0.99, { lastWasJackpot: true });
  assert.equal(out.result, "gem");
});

test("banking moves carried value into the Vault", () => {
  assert.deepEqual(bank(40, 100), { carried: 0, banked: 140 });
});
