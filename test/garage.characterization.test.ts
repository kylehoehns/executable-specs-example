// Compares every fee with a saved copy of what the code charged before. Nobody
// has agreed that these fees are right: the agreed ones are in features/.
//
// If this fails, ask whether the change was intended. If it was, save the new
// fees and have a person read the diff:
//
//   node --test --test-update-snapshots "test/**/*.test.ts"
import { test } from "node:test";
import { feeAtExit } from "../src/garage.ts";

const THREE_DAYS = 3 * 24 * 60;

test("fees for every half minute of a three-day stay are unchanged", (t) => {
  const fees: string[] = [];
  for (let minutes = 0; minutes <= THREE_DAYS; minutes += 0.5) {
    fees.push(`${minutes} min: $${feeAtExit({ minutes })}`);
  }
  t.assert.snapshot(fees);
});
