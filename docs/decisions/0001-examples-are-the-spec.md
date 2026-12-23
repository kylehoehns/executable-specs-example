# 1. The approved examples are the spec and the tests

**Status:** accepted

We want one place that says what the system does, that anyone can read, and that
fails when it stops being true.

**Decision:** the examples live in `features/` as Gherkin and Cucumber runs them.
They reach the system only through its public function, `feeAtExit`.

**Why not something else**

- **Markdown specs** (OpenSpec, for example) help people agree on a change, but
  nothing fails when the code stops matching them.
- **Tests written in TypeScript** need fewer tools, but are harder for
  non-developers to check.

**What it costs:** a small file, `steps/parking.steps.ts`, has to connect each
sentence to the code. And the spec only protects behavior that has an example.
