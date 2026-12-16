# Log Secret Redactor — Fastest

[![make.fun · u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/mhmadrfqh-fps/log-secret-redactor-fastest/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/mhmadrfqh-fps/log-secret-redactor-fastest/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

Entry for the make.fun bounty [Fastest Log Secret Redactor: Mask PII & Keys](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f) ($2 USDC, 3 paid places).

## Approach

The brief is exactly three JavaScript regex replacements applied to the whole
text in order: API keys `(sk|pk|mfk)_[A-Za-z0-9_-]{12,}` become `[KEY]`, then
emails become `[EMAIL]`, then 16-digit cards become `[CARD]`. The rules note
the plain three-`replace` reference beat hand-written scanners, exec-piece
rebuilds, and line-by-line variants, so this entry keeps V8's regex engine
doing the work and optimizes everything around it.

The one real saving: the file is read as **latin1**, not UTF-8. Every pattern
is pure ASCII, non-ASCII characters never occur inside a match, and bytes
>= 128 are non-word characters — exactly how JS `\b` treats decoded
non-ASCII letters. Latin1 maps each byte to one code unit, so the output
buffer is byte-identical to the UTF-8 route while skipping UTF-8 decode and
encode of a ~2 MB log entirely. CRLF endings, a missing final newline, and
multi-byte characters split across any offset all pass through untouched,
because nothing is ever decoded in pieces.

## Usage

The grader mounts one test at `/input/<id>.in`; the program writes
`/output/<id>.out`. Locally, `MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR`
override those paths (grade-local's process driver).

| Step | Command |
|---|---|
| Run | `node main.ts` |
| Grade locally | `node cli/makefun.mjs grade-local --kit . --bot <repo>` |

Built with Muse Spark 1.3 (Meta) via the Muse app.
