# Executable specs example

People agree on what "done" means using plain-language examples. Those examples
run as tests, and stay with the code as the record of what the system does.

**Start here:** [features/parking-fees.feature](features/parking-fees.feature).
It is the spec for a small parking garage, and it is also the test suite.

You need Git and Node 24 (or 22.18+, or 26+).

```bash
git clone https://github.com/kylehoehns/executable-specs-example.git
cd executable-specs-example
npm install
npm test
```

## Add a feature

The garage can't handle a lost ticket yet. The request: **"A lost ticket should
cost a flat $20."** It sounds complete. Is it?

**With a coding agent.** Open the repo in Claude Code and type:

```text
/ship-feature a lost ticket should cost a flat $20
```

It questions you about the request, writes your answers as examples, and waits
for you to approve them. Then it builds, checks its work and opens a pull request.
Fork the repo first if you want that last step.

**By hand.** The steps are the same:

1. **Agree.** On a branch, add a lost-ticket `Rule:` to the spec, with examples.
   What if the driver stayed ten minutes? Three days?
2. **See it fail.** `npm test` fails on the new examples only.
3. **Build.** Change `steps/` and `src/` until it passes. Leave the spec alone.
4. **Refactor.** Rewrite the inside of `feeAtExit`. No example needs to change.

Once you've tried it yourself, compare yours with [a finished version](https://github.com/kylehoehns/executable-specs-example/pull/2).

## Try to fool it

**Break a rule.** In `src/garage.ts`, change `FREE_MINUTES` from `30` to `31` and
run `npm test`. The 31-minute example fails: it expected $3 and got $0.

**Now cheat.** In the spec, change the fee on the `0 | 31` row from `3` to `0`.
The examples pass, but `npm test` still fails: `test/` has a saved copy of the old
fees. Save the new ones too:

```bash
node --test --test-update-snapshots "test/**/*.test.ts"
```

Now `npm test` passes. But `npm run spec:changes` shows the row you changed, and so
does the `checks` summary on a pull request. Nothing is blocked, because specs are
allowed to change. A person decides whether anyone agreed to it.

Both also show changes to `steps/`. Editing the code behind a sentence can change
what an example tests while the spec looks untouched.

Undo it all with `git restore src features test`.

## What's here

| Where | What it says |
| --- | --- |
| `features/` | What the system does, in Gherkin, run by [Cucumber](https://cucumber.io/docs/) |
| `GLOSSARY.md` | What the words mean |
| `docs/adr/` | Why it is built this way |
| `steps/` | Which code each sentence runs |
| `src/` | The system itself |
| `test/` | A saved copy of the fees the code charges today. Nobody has agreed to them |
| `.agents/skills/` | The agent workflow, mostly [Matt Pocock's skills](https://github.com/mattpocock/skills) |

In a bigger system, split `features/` by business area: read the part you're
changing, run all of it.

## What doesn't belong in the spec

Use this for any behavior the business would care about if it changed. Leave out:

- **Technical details**, like retries or parsing. Use ordinary tests.
- **Things an example can't settle**, like whether a page looks right.
- **Experiments you'll throw away.** If you keep one, write its examples first.

Examples only help if a person really agrees to them, and they only protect
behavior that has one. We believe in working this way and are trying it out. This
repo doesn't prove it gives better results.
