#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
# A deliberate clean rebuild until incremental invalidation is verified.
# Regenerate core's classes from the actual local dtx sources.
npm run build:latex
npm run verify:local
cli=.local-components/tex4npm/bin/tex4npm.js
node "$cli" clean
export TEXINPUTS="${TEXINPUTS:-}:"
# Preserve the build transcript even if compilation fails.
mkdir -p .dev-logs
node "$cli" build 2>&1 | tee .dev-logs/build.log
for f in dist/ximera.js dist/ximera.css dist/smoke/main.html dist/smoke-course.html dist/smoke-course/smoke/main.html; do
  test -s "$f" || { echo "Missing expected build output: $f" >&2; exit 1; }
done
grep -q 'data-correct-text=' dist/smoke/main.html || { echo "Smoke answer not extracted" >&2; exit 1; }
echo "Basic artifact checks passed; browser behavior still needs manual testing."
echo "Open /smoke-course.html after npm run serve."
