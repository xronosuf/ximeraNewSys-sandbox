# Ximera feature regression suite

Initial inventory compared with the classic XimeraProject/ximeraLatex master source (52cf7ceef6093c9d442d0084f8f2e29da7796db9) and current components; not a guarantee of legacy feature parity. 25 standard candidate activities in feature-course.tex, 16 exploratory probes excluded from ordinary builds. This is intentionally stock components, not Jeff's accessibility overlays. No production student data, Canvas or Modulus required.

## Run

- `npm run build` builds the normal smoke and feature xourses together. Open `/feature-course.html` on the normal server (8000). If a fixture fails, tex4npm may abort before materializing the xourse; use isolated mode below.
- `npm run test:features` compiles each standard fixture in isolation, continuing after failures. `npm run test:features -- --all` includes probes, or use `--probes` or explicit fixture IDs, e.g. `npm run test:features -- answers answer-math`.
- `npm run serve:features` serves the result index on private port 8001. In Codespaces open port 8001 and the root page. Each independently built page has its own bundle; logs and JSON are under .feature-results (ignored). The matrix may take substantial time; it is synchronous and exits nonzero for failed/review cases. Do not run it simultaneously with the normal build (shared source staging).
- BUILD PASS means CLI succeeded, artifacts exist, source PDF was produced, and basic expected markers were present. REVIEW means markers or visible TeX diagnostics require inspection; BUILD FAIL means CLI/artifact failure. None of these statuses means the page behavior has passed. TeX exit handling and log cleanup are known risks. Record browser results separately using the checklist below. The result index links a copied source PDF when produced. Individual probes may intentionally fail or have placeholder external resource IDs.

## Manual coverage checklist

Use private forwarded ports. Test incorrect before correct answers, keyboard-only interaction, refresh/reset, browser console, standalone vs xourse-scoped page, narrow viewport, and generated PDF where applicable. Use a fresh state/reset when rechecking. Record actual behavior, version/commit and error details. Leave server persistence, grading and multi-page aggregation untested until a suitable Modulus server is available.

| ID | Feature | Build | HTML interaction | PDF | Accessibility | Notes |
|---|---|---|---|---|---|---|
| document | Document structure and mathematics | PASS | Not run | Not run | Not run |  |
| macros | Custom macros and local dependencies | PASS | Not run | Not run | Not run |  |
| theorems | Theorem and exposition environments | PASS | Not run | Not run | Not run |  |
| outcomes | Learning outcomes and metadata | PASS | Reported pass | Not run | Not run | User reports shortlist check worked; detailed interaction subcases not individually recorded. |
| problem-types | Problem, exercise, question and exploration | PASS | Not run | Not run | Not run |  |
| answers | Answer placement and equivalence | PASS | Partial | Not run | Not run | Inline and multiple blanks worked; equivalent expression accepted. Display-style answer showed a red literal \\answer and no input. |
| answer-formats | Answer formats and tolerance | PASS | Not run | Not run | Not run |  |
| answer-math | Answers in mathematical structures | REVIEW | Fail / investigate | Not run | Not run | Display-math answer failure reported; do not infer individual aligned/matrix/fraction/exponent cases passed. |
| multiple-choice | Multiple choice | PASS | Reported pass | Not run | Not run | User reports shortlist check worked; detailed interaction subcases not individually recorded. |
| select-all | Select all | PASS | Reported pass | Not run | Not run | User reports shortlist check worked; detailed interaction subcases not individually recorded. |
| word-choice | Inline word choice | PASS | Reported pass | Not run | Not run | User reports shortlist check worked; detailed interaction subcases not individually recorded. |
| free-response | Free response | PASS | Reported pass | Not run | Not run | User reports shortlist check worked; detailed interaction subcases not individually recorded. |
| nested | Nested problems and sequencing | PASS | Reported pass | Not run | Not run | User reports shortlist check worked; detailed interaction subcases not individually recorded. |
| feedback | Hints, feedback and solutions | PASS | Reported pass | Not run | Not run | User reports shortlist check worked; detailed interaction subcases not individually recorded. |
| foldables | Foldables, accordions and expandables | PASS | Not run | Not run | Not run |  |
| dialogue-code | Dialogue, code and verbatim | PASS | Not run | Not run | Not run |  |
| graphics | Images, TikZ and alternate text | PASS | Visual pass | Not run | Not run | Screenshot shows labeled axes, blue line, gradient image and Show Alt Text control. Alt-text content/keyboard and PDF not verified. |
| plots | PGFPlots, colors and complex graphics | PASS | Not run | Not run | Not run |  |
| links | Links and references | PASS | Not run | Not run | Not run |  |
| visibility | HTML/PDF visibility and instructor notes | PASS | Not run | Not run | Not run |  |
| handout | Handout option | PASS | Not run | Not run | Not run |  |
| numbering | Problem numbering and print options | PASS | Not run | Not run | Not run |  |
| videos | YouTube embedding | PASS | Not run | Not run | Not run |  |
| desmos | Desmos and GeoGebra embedding (probe) | PASS | Not run | Not run | Not run |  |
| graph | Legacy graph macro (probe) | REVIEW | Not run | Not run | Not run | Build REVIEW; investigate diagnostic/marker output. |
| javascript | JavaScript and inline JS (probe) | PASS | Not run | Not run | Not run |  |
| ungraded | Ungraded interaction (probe) | PASS | Not run | Not run | Not run |  |
| answer-options | Legacy answer options and IDs (probe) | PASS | Not run | Not run | Not run |  |
| validator | Custom answer validation (probe) | PASS | Not run | Not run | Not run |  |
| sage-runtime | SageCell and Sage output (probe) | PASS | Fail | Not run | Not run | Test content blank; neither executable cell nor automatic output visible. |
| sage-build | SageTeX compilation (probe) | PASS | Fail | Not run | Not run | Rendered red literal \\sage with fixtureValue instead of evaluated 42. |
| all-packages | All standard packages loaded together (probe) | PASS | Not run | Not run | Not run |  |
| print-switches | Suppressed metadata and instructor options (probe) | PASS | Not run | Not run | Not run |  |
| external-widgets | Other legacy external widget macros (probe) | PASS | Not run | Not run | Not run |  |
| custom-env | Author-created problem environment (probe) | PASS | Not run | Not run | Not run |  |
| layout-controls | Leash, suppression and custom counter | PASS | Not run | Not run | Not run |  |
| print-answer-formats | Custom print answer formatting | PASS | Not run | Not run | Not run |  |
| choice-values | Choice IDs and values (probe) | PASS | Not run | Not run | Not run |  |
| widget-script | Author-supplied JavaScript widget (probe) | PASS | Not run | Not run | Not run |  |
| xourse-options | Xourse practice, graded wrappers and options (probe) | PASS | Not run | Not run | Not run |  |

## Initial baseline — 2026-12-03

Codespaces local-components run: 39 BUILD PASS, 2 REVIEW (`answer-math`, `graph`), 0 BUILD FAIL. Browser checks recorded above from user reports/screenshots; this is not a full browser or accessibility regression run. The Sage build fixture's compile/marker pass is not evidence of actual evaluation (the expected value also occurs in its explanatory text). Investigate both answer extraction in display math and the Sage build/runtime integration; preserve the passing inline/equivalent-answer behavior. Graph review has not yet been diagnosed. No Modulus or production server testing performed.

## Remaining coverage

This initial suite is based on source comparisons, not a complete audit of all classic class option combinations or Xronos-specific course usage. Further coverage: all remaining option combinations (including further xourse options and practice/graded wrapper interactions), author-specific preambles, exact custom validator syntax, runtime Sage randomization and persistence, custom widgets/asset handling, advanced macro export, accessibility assistive technology checks, external resource playback using verified IDs, and existing Xronos activities. Add minimal reproducible fixtures as discrepancies are found; keep expected behavior and observed behavior separate. Do not fix upstream source merely to make a marker check pass.

## Batch verification (2026-12-03)

After the display-math fix, the maintainer confirmed that the previous display answers now render. Before proposing the next individual upstream PRs, test the batch of changes to scoped image copying, default embed titles, the page progress accessible label, and TeX diagnostics. Use `node --test .local-components/answer/test/postprocess.test.js .local-components/tex4npm/src/xourse.test.js .local-components/tex4npm/src/compile.test.js .local-components/chrome/test/postprocess.test.js` and `npm run test:features -- --all`, followed by `npm run build` for scoped activity images. The matrix now checks exact answer counts in the two answer fixtures and title markers in embed probes. A nonzero TeX pass can legitimately produce usable output; these are flagged for review rather than silently accepted. The new fallback titles identify embed type, not the specific author-selected resource; full accessibility still needs evaluation. Do not interpret `REVIEW` as a new regression without comparing the underlying diagnostics, since earlier builds hid many TeX errors.

## Retired legacy probe (2026-12-03)

Removed `hide-env` from active tests alongside removal of the unfinished `\hideEnv` macro in components. Historical Ximera examples document the command as broken and comment out its tests. The prior 41-fixture baseline remains historical; the current suite has 40 fixtures (25 standard, 15 probes). `\clearEnv`, `suppress` and problem numbering are unaffected. Do not count retiring a fixture as a successful compilation fix.

## Integration branch validation (2026-12-03)

This sandbox branch pairs with components branch `integration/accepted-prs-2026-12-03`. Root override pins Modulus agent 0.13.1 to match PR #5; run npm install to refresh the workspace lockfile (old lock intentionally retained until resolved locally). Check `npm ls @modulus-learning/agent math-expressions` for 0.13.1 and 2.0.0-alpha96 respectively. Run `npm run verify:local`, `npm run test:components`, `npm run test:features -- --all`, then `npm run build`. Compare with prior 36 clean / four outstanding reviews after hideEnv removal. Added mathematical word-choice exercise for #18. In real browser check inline/display answers, multiple choice, select-all, math word-choice (including with network throttling and restored selection), keyboard-only foldables, correctness announcements, focus indicators, and xourse-scoped graphics. Verify offline/local Modulus agent startup; authenticated LMS launch remains deferred. No new deployment against AWS. Do not merge until combined results reviewed.

## Expanded integration checks (2026-12-04)

Same 40 fixtures. The answer-math fixture now expects 12 extracted blanks, including numeric and symbolic nth roots, styled fractions and exponent grouping. The answer-formats fixture now expects seven blanks and exercises signed integers, strict scientific notation and trailing decimal points. Test wrong answers before correct answers and verify that the preview agrees with the checker. For #7's shared-progress refactor, compare local navbar percentage to actual mock/standalone progress through nested completion and reset; existing grading eligibility has intentionally not changed. For #20's save-status warnings, standalone sessions must show no warning; authenticated connection/lifecycle behavior is covered by mock tests only until institutional testing is available. No automated browser or TeX results claimed for these additions.

## Graphics and foldable browser findings (2026-12-04)

Targeted answer-math rerun passed after escaping literal exponent examples; aggregate results are 36 clean / four known reviews / zero build failures. Full 28-file build succeeded again. Sandbox workspace lockfile checkpoint 2684c99: 334 to 187 entries, 148 removed, one added (nested agent), no version changes among retained entries, npm ls --all exited 0; 583 component tests passed before this checkpoint. Browser evidence: imported PNG and alternate text work; TikZ and PGFPlots images are broken in scoped pages. Diagnostic shows both canonical and scoped HTML reference main0x.svg, absent in dist but present in the source directories alongside main-figure0.svg. Foldable toggle and visible label work; generic accordion/expandable panels are static because no generic controller is registered. Component repair 551425587cc36bfa9bae6eb588d3ffcc7f729c6f adds referenced-SVG recovery before inlining, pending real Codespace testing. The feature runner now checks graphics/plots image environments and local referenced asset existence in isolated builds; an SVG inlined in HTML is acceptable. This is not a rendering or SVG validity test. The existing PDF externalization problem and accordion implementation remain separate tasks. For a clean reproduction, preserve generated source SVGs outside the tree before rerunning the two fixtures; do not commit generated files.

## Integration scope freeze

Selectable mathematical SVG text is deferred per maintainer decision. Missing image environments, missing graphics, and missing referenced local assets still contribute to REVIEW. Missing SVG text and embedded WOFF2 fonts now appear separately as DEFERRED A11Y messages, deferredAccessibility in results.json, and a dedicated results-index column; they do not affect ordinary build status. Existing result rows from older runs should be refreshed by rerunning the matrix. This is an explicit scope change, not a claim that the SVG accessibility problem is resolved. Components 73968c11d102e246d4bc0b21881be9d40f603604 restores the earlier HTML hook while preserving paired PDF/SVG generation and missing-artifact recovery. Final combined verification still required. No accordion/expandable implementation is included.
