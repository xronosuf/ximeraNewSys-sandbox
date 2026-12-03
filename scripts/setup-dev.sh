#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
for tool in git node npm make pdflatex latex tex4ht t4ht python3; do
  command -v "$tool" >/dev/null || { echo "Missing required tool: $tool" >&2; exit 1; }
done
if [[ ! -d .local-components/.git ]]; then
  if [[ -e .local-components ]]; then
    echo ".local-components exists but is not a Git checkout; refusing to overwrite it." >&2
    exit 1
  fi
  git clone https://github.com/xronosuf/components.git .local-components
fi
# Never pull, switch branches or discard local edits automatically.
git -C .local-components status --short --branch
npm install --no-audit --no-fund
npm run verify:local
echo "Local dependency setup complete. Run npm run build, then npm run serve."
