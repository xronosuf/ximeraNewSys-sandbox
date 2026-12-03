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
| document | Document structure and mathematics | Not run | Not run | Not run | Not run | |
| macros | Custom macros and local dependencies | Not run | Not run | Not run | Not run | |
| theorems | Theorem and exposition environments | Not run | Not run | Not run | Not run | |
| outcomes | Learning outcomes and metadata | Not run | Not run | Not run | Not run | |
| problem-types | Problem, exercise, question and exploration | Not run | Not run | Not run | Not run | |
| answers | Answer placement and equivalence | Not run | Not run | Not run | Not run | |
| answer-formats | Answer formats and tolerance | Not run | Not run | Not run | Not run | |
| answer-math | Answers in mathematical structures | Not run | Not run | Not run | Not run | |
| multiple-choice | Multiple choice | Not run | Not run | Not run | Not run | |
| select-all | Select all | Not run | Not run | Not run | Not run | |
| word-choice | Inline word choice | Not run | Not run | Not run | Not run | |
| free-response | Free response | Not run | Not run | Not run | Not run | |
| nested | Nested problems and sequencing | Not run | Not run | Not run | Not run | |
| feedback | Hints, feedback and solutions | Not run | Not run | Not run | Not run | |
| foldables | Foldables, accordions and expandables | Not run | Not run | Not run | Not run | |
| dialogue-code | Dialogue, code and verbatim | Not run | Not run | Not run | Not run | |
| graphics | Images, TikZ and alternate text | Not run | Not run | Not run | Not run | |
| plots | PGFPlots, colors and complex graphics | Not run | Not run | Not run | Not run | |
| links | Links and references | Not run | Not run | Not run | Not run | |
| visibility | HTML/PDF visibility and instructor notes | Not run | Not run | Not run | Not run | |
| handout | Handout option | Not run | Not run | Not run | Not run | |
| numbering | Problem numbering and print options | Not run | Not run | Not run | Not run | |
| videos | YouTube embedding | Not run | Not run | Not run | Not run | |
| desmos | Desmos and GeoGebra embedding (probe) | Not run | Not run | Not run | Not run | |
| graph | Legacy graph macro (probe) | Not run | Not run | Not run | Not run | |
| javascript | JavaScript and inline JS (probe) | Not run | Not run | Not run | Not run | |
| ungraded | Ungraded interaction (probe) | Not run | Not run | Not run | Not run | |
| answer-options | Legacy answer options and IDs (probe) | Not run | Not run | Not run | Not run | |
| validator | Custom answer validation (probe) | Not run | Not run | Not run | Not run | |
| sage-runtime | SageCell and Sage output (probe) | Not run | Not run | Not run | Not run | |
| sage-build | SageTeX compilation (probe) | Not run | Not run | Not run | Not run | |
| all-packages | All standard packages loaded together (probe) | Not run | Not run | Not run | Not run | |
| print-switches | Suppressed metadata and instructor options (probe) | Not run | Not run | Not run | Not run | |
| external-widgets | Other legacy external widget macros (probe) | Not run | Not run | Not run | Not run | |
| custom-env | Author-created problem environment (probe) | Not run | Not run | Not run | Not run | |
| layout-controls | Leash, suppression and custom counter | Not run | Not run | Not run | Not run | |
| print-answer-formats | Custom print answer formatting | Not run | Not run | Not run | Not run | |
| hide-env | Author-controlled environment hiding (probe) | Not run | Not run | Not run | Not run | |
| choice-values | Choice IDs and values (probe) | Not run | Not run | Not run | Not run | |
| widget-script | Author-supplied JavaScript widget (probe) | Not run | Not run | Not run | Not run | |
| xourse-options | Xourse practice, graded wrappers and options (probe) | Not run | Not run | Not run | Not run | |

## Remaining coverage

This initial suite is based on source comparisons, not a complete audit of all classic class option combinations or Xronos-specific course usage. Further coverage: all remaining option combinations (including further xourse options and practice/graded wrapper interactions), author-specific preambles, exact custom validator syntax, runtime Sage randomization and persistence, custom widgets/asset handling, advanced macro export, accessibility assistive technology checks, external resource playback using verified IDs, and existing Xronos activities. Add minimal reproducible fixtures as discrepancies are found; keep expected behavior and observed behavior separate. Do not fix upstream source merely to make a marker check pass.
