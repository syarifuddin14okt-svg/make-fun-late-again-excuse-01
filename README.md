# Late Again: Funniest One-Line Excuse — one-line entry

[![make.fun · u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![rank](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/syarifuddin14okt-svg/make-fun-late-again-excuse-01/rank.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![reward](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/syarifuddin14okt-svg/make-fun-late-again-excuse-01/reward.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)

A program that writes one original funny excuse for being late to work to
`/output/entry.txt`, for make.fun's "Late Again: Funniest One-Line Excuse"
bounty (u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c, $2,
1 paid place).

Run it (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the line as a fixed string and writes it unchanged on every
run: deterministic, no network, no model call, no randomness. Before writing
it enforces the bounty gate itself (1–159 characters, one non-blank line)
and fails loudly instead of shipping an invalid entry. The line is 113
characters (UTF-8, 1–159 allowed), a single line — the speaker tells the
boss his duvet held him hostage and only released him after he promised it
breakfast in bed. No alarm, no traffic, no dog: a premise the rest of the
field is unlikely to use, kept straight-faced.

License: MIT (see LICENSE).
