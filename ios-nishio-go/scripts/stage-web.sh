#!/bin/bash
# Xcode のビルドで、リポジトリの Web 資産をアプリの Web/ へコピーする。
# 原寸の写真フォルダ nishio-go/photodots/（約 4GB）は入れない。画面が読む小さい絵は photodots-s。
set -euo pipefail
: "${SRCROOT:?SRCROOT がありません}"
: "${TARGET_BUILD_DIR:?TARGET_BUILD_DIR がありません}"
: "${UNLOCALIZED_RESOURCES_FOLDER_PATH:?UNLOCALIZED_RESOURCES_FOLDER_PATH がありません}"

ROOT="$(cd "$SRCROOT/.." && pwd)"
DEST="$TARGET_BUILD_DIR/$UNLOCALIZED_RESOURCES_FOLDER_PATH/Web"
mkdir -p "$DEST"

check_sri() {
  local file="$1" expect="$2" got
  got="$(openssl dgst -sha256 -binary "$file" | openssl base64 -A)"
  if [ "$got" != "$expect" ]; then
    echo "同梱した Leaflet が、Web 版の照合値と違います: $file" >&2
    echo "got=$got" >&2
    exit 1
  fi
}
check_sri "$SRCROOT/vendor/leaflet/leaflet.js" "20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
check_sri "$SRCROOT/vendor/leaflet/leaflet.css" "p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="

cp "$ROOT/nishio-go.html" "$ROOT/nishio-go.webmanifest" "$DEST/"
cp "$SRCROOT/privacy.html" "$DEST/privacy-ios.html"
mkdir -p "$DEST/nishio-go" "$DEST/shared" "$DEST/vendor"
rsync -a --delete \
  --exclude '/photodots/' \
  --exclude '.DS_Store' \
  "$ROOT/nishio-go/" "$DEST/nishio-go/"
rm -rf "$DEST/nishio-go/photodots"
rsync -a --delete --exclude '.DS_Store' "$ROOT/shared/" "$DEST/shared/"
rsync -a --delete --exclude '.DS_Store' "$SRCROOT/vendor/leaflet/" "$DEST/vendor/leaflet/"

test ! -d "$DEST/nishio-go/photodots"
test -f "$DEST/nishio-go.html"
test -f "$DEST/nishio-go/min/style.css"
test -f "$DEST/nishio-go/min/game.js"
test -f "$DEST/nishio-go/min/pixel.js"
test -f "$DEST/shared/card-boot.js"
test -f "$DEST/shared/card-album.js"
test -f "$DEST/shared/rich-mark-paint.js"
test -f "$DEST/vendor/leaflet/leaflet.js"
test -f "$DEST/vendor/leaflet/leaflet.css"
test -f "$DEST/vendor/leaflet/images/marker-icon.png"
test -f "$DEST/privacy-ios.html"
echo "stage-web: $DEST"
