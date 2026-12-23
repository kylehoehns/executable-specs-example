import assert from "node:assert/strict";
import { Given, Then, When } from "@cucumber/cucumber";
import { feeAtExit, type Stay } from "../src/garage.ts";

// Cucumber gives each example its own fresh `this`.
type Example = { stay: Stay; fee: number };

Given("a driver has parked for {int} hours and {int} minutes", function (this: Example, hours: number, minutes: number) {
  this.stay = { minutes: hours * 60 + minutes };
});

Given("they have lost their ticket", function (this: Example) {
  this.stay.lostTicket = true;
});

When("they pay at the exit", function (this: Example) {
  this.fee = feeAtExit(this.stay);
});

Then("the fee is ${int}", function (this: Example, expected: number) {
  assert.equal(this.fee, expected);
});
