import assert from "node:assert/strict";
import { Given, Then, When } from "@cucumber/cucumber";
import { feeAtExit, type Visit } from "../src/garage.ts";

// Cucumber gives each example its own fresh `this`.
type Example = { visit: Visit; fee: number };

Given("a driver has parked for {int} hours and {int} minutes", function (this: Example, hours: number, minutes: number) {
  this.visit = { minutes: hours * 60 + minutes };
});

Given("they have lost their ticket", function (this: Example) {
  this.visit.lostTicket = true;
});

When("they pay at the exit", function (this: Example) {
  this.fee = feeAtExit(this.visit);
});

Then("the fee is ${int}", function (this: Example, expected: number) {
  assert.equal(this.fee, expected);
});
