# The approved examples are both the spec and the tests

We want one description of the system that anyone can read and that fails when it
stops being true. So the examples in `features/` are Gherkin, run by Cucumber
through the public function `feeAtExit`, at the cost of a small file that connects
each sentence to the code.

## Considered Options

- **Prose specs in Markdown**, as tools like OpenSpec use: good for agreeing on a
  change, but nothing fails when the code stops matching them.
- **Tests written in TypeScript**: fewer tools, but harder for non-developers to check.
