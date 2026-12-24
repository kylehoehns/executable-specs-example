// Records what the code does today, for stays the examples in features/ don't
// cover. Nobody has agreed that these fees are right. If one fails, ask whether
// the change was intended. If the business cares about the answer, move it to
// features/ as an example.
import assert from "node:assert/strict";
import { test } from "node:test";
import { feeAtExit } from "../src/garage.ts";

const observed = [
  { stay: "a negative stay", minutes: -10, fee: 0 },
  { stay: "a stay of no time", minutes: 0, fee: 0 },
  { stay: "half a minute past the free period", minutes: 30.5, fee: 3 },
  { stay: "half a minute into the second hour", minutes: 60.5, fee: 6 },
  { stay: "30 minutes into the second day", minutes: 24 * 60 + 30, fee: 23 },
];

for (const { stay, minutes, fee } of observed) {
  test(`${stay} currently costs $${fee}`, () => {
    assert.equal(feeAtExit({ minutes }), fee);
  });
}
