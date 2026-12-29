#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CAPTURE_URL="${CAPTURE_URL:?Set CAPTURE_URL}"
CAPTURE_DIR="${CAPTURE_DIR:?Set CAPTURE_DIR}"
RUNTIME_DIR="${RUNTIME_DIR:-/home/runner/work/_temp/omgithub-runtime}"

/usr/bin/time -p mkdir -p "$CAPTURE_DIR"

cd "$PROJECT_DIR"
set +e
/usr/bin/time -p env CAPTURE_URL="$CAPTURE_URL" CAPTURE_DIR="$CAPTURE_DIR" node "$RUNTIME_DIR/scripts/default-capture.mjs"
status=$?
set -e

if [[ $status -ne 0 ]]; then
  echo "Capture failed with status $status" >&2
  exit "$status"
fi

desktop="$CAPTURE_DIR/final-desktop.png"
mobile="$CAPTURE_DIR/final-mobile.png"
/usr/bin/time -p test -s "$desktop"
/usr/bin/time -p test -s "$mobile"

printf 'Captured desktop: %s\nCaptured mobile: %s\n' "$desktop" "$mobile"
