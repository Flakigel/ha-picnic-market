#!/usr/bin/env bash
# Run only in a clean, trusted checkout. Install tools without modifying the host Python or Node.
set -euo pipefail
umask 077
export CI=1
unset GITHUB_TOKEN FORGEJO_TOKEN ACTIONS_RUNTIME_TOKEN ACTIONS_ID_TOKEN_REQUEST_TOKEN
work=$(mktemp -d "$PWD/.market-ci.XXXXXXXX")
trap 'rm -rf -- "$work"' EXIT
export TMPDIR="$work"
export UV_LINK_MODE=copy
# Keep downloaded packages out of other projects' caches.
export UV_CACHE_DIR="${XDG_CACHE_HOME:-$HOME/.cache}/picnic-market/uv"
export npm_config_cache="${XDG_CACHE_HOME:-$HOME/.cache}/picnic-market/npm"
if ! command -v uv >/dev/null; then
  # Debian x86-64 bootstrap for runners without pip/venv. Only extract the verified uv executable.
  python3 - "$work/uv" <<'PY'
import hashlib, io, pathlib, sys, urllib.request, zipfile
url = ("https://files.pythonhosted.org/packages/3a/ad/3c2a81d66d1839063662e5b6c0002ec31f8ee987dbc5295747627ca6160a/"
       "uv-0.13.5-py3-none-manylinux_2_17_x86_64.manylinux2014_x86_64.whl")
with urllib.request.urlopen(url, timeout=90) as response:
    data = response.read()
if hashlib.sha256(data).hexdigest() != "fa8d26e08e34c29c0c4e820cf3181757086d547240b4f4d31ff1d8bd810ca946":
    raise SystemExit("Unexpected uv wheel checksum")
out = pathlib.Path(sys.argv[1])
with zipfile.ZipFile(io.BytesIO(data)) as archive:
    out.write_bytes(archive.read("uv-0.13.5.data/scripts/uv"))
out.chmod(0o700)
PY
  export PATH="$work:$PATH"
fi

# Daidalos preloads multiple toolchains in the shared Ubuntu image. Pick the
# newest patch release of the requested major/minor, without setup actions.
cache=${RUNNER_TOOL_CACHE:-/opt/hostedtoolcache}
python_bin=$(find "$cache/Python" -path '*/3.14.*/x64/bin/python' -print 2>/dev/null | sort -V | tail -1 || true)
node_bin=$(find "$cache/node" -path '*/24.*/x64/bin/node' -print 2>/dev/null | sort -V | tail -1 || true)
packages=(pytest-homeassistant-custom-component==0.13.375 ruff==0.17.7)
if [[ -x "$node_bin" ]]; then
  export PATH="${node_bin%/*}:$PATH"
else
  packages+=(nodejs-wheel==24.19.0)
fi
uv venv --python "${python_bin:-3.14}" "$work/venv"
export VIRTUAL_ENV="$work/venv"
export PATH="$VIRTUAL_ENV/bin:$PATH"
python --version
uv pip install --python "$VIRTUAL_ENV/bin/python" "${packages[@]}"
node --version
# Keep the versions selected by Home Assistant for shared libraries.
uv pip install --python "$VIRTUAL_ENV/bin/python" --no-deps python-picnic-api2==2.0.4
python scripts/translations.py
git diff --exit-code -- custom_components/picnic_market/strings.json custom_components/picnic_market/translations
ruff check custom_components scripts tests
ruff format --check custom_components scripts tests
python -m pytest -q
npm ci --ignore-scripts --no-audit --no-fund
npm run build
npm run check
git diff --exit-code -- custom_components/picnic_market/frontend/picnic-market.js
if [[ -z "${CHROME:-}" ]]; then
  export CHROME
  CHROME=$(node --input-type=module -e 'import c from "@sparticuz/chromium"; console.log(await c.executablePath())')
fi
"$CHROME" --version
node tests/frontend/visual.mjs
node tests/frontend/pantry.mjs
node tests/frontend/stock-index.mjs
node tests/frontend/stock-room.mjs
node tests/frontend/restock-model.mjs
node tests/frontend/restock.mjs
node tests/frontend/e2e.mjs
