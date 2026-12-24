---
name: ship-feature
description: Take a feature request from a rough idea to an open pull request, agreeing on runnable examples before building.
argument-hint: "<what you want, or a GitHub issue number>"
disable-model-invocation: true
---

# Ship a feature

The examples in `features/` are the spec. People decide what they say. You build
until they pass.

## 1. Understand

Read the request (`gh issue view <N> --comments` for an issue number), then
`GLOSSARY.md` if it exists, the features for that area, and any ADR that touches it.

Call the Skill tool twice, for `grilling` and `domain-modeling`. Push on
boundaries, on what the request leaves out, and on any existing example it would
contradict. Settled terms go in `GLOSSARY.md`.

## 2. Agree on the examples

Branch from an up-to-date `main`. Write what was settled as Gherkin in
`features/`, one `Rule:` per business rule, with an example on each side of every
boundary. Match the wording of the steps already there.

Show the person the new and changed examples and **stop until they approve them**.

Then run `npm test`. The new examples should fail and the rest should pass. If a
new one already passes, find out why before going on. Commit the examples on
their own.

## 3. Build

Change `src/`, and `steps/` when there is a new sentence, until `npm test` passes.
Leave `features/` alone. If an example turns out to be wrong, go back to step 2
with the person.

## 4. Verify

- `npm test` passes.
- `npm run spec:changes` shows the approved examples, plus only the step code
  they need.
- Each new rule is really protected: break it in `src/`, see its example fail,
  and put it back.
- Existing behavior changed only where someone agreed. If you changed code that
  was already there, compare old and new: a throwaway script, kept outside the
  repo, calls the same public function from `main` and from your branch. Sweep
  inputs `main` already accepts, in steps finer than the examples use and past
  their largest values. Every difference traces to an approved example. Fix the
  ones that don't, or take them back to step 2 if the new behavior might be right.

Commit, then call the Skill tool with `code-review` against `main`, naming the
changed files in `features/` as the spec. Fix what holds up, run `npm test` and
the comparison again, and commit.

## 5. Open the pull request

Call the Skill tool with `pr` to write the body, and include the
`npm run spec:changes` output and what the comparison swept and found. Push and
open the pull request, closing the issue if there is one.

If you can't push to this repo, leave the branch as it is and give the person the
body.

Stop there. A person decides whether to merge.
