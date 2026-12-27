#!/usr/bin/env bash
set -euo pipefail
umask 077
[[ $BUILD =~ ^[1-9][0-9]{0,8}$ ]] || exit 2
case "$PLATFORM" in ios|android) ;; *) exit 2;; esac
case "$STAGE" in check|test|production) ;; *) exit 2;; esac
if [[ $1 == validate ]]; then
  [[ $STAGE != production || $CONFIRM == "RELEASE-$BUILD" ]] || exit 2
  exit 0
fi
[[ $STAGE != production ]]
cd "$PLATFORM-nishio-go"
tmp=$RUNNER_TEMP
verify() {
  python3 ../mobile-release/verify.py "$1"
}
if [[ $PLATFORM == ios ]]; then
  xcode=(xcodebuild -project NishioGo.xcodeproj -scheme NishioGo -configuration Release
         -destination 'generic/platform=iOS' CURRENT_PROJECT_VERSION="$BUILD")
fi
if [[ $1 == check ]]; then
  if [[ $PLATFORM == android ]]; then
    node scripts/check-android.js
    bash gradlew --no-daemon assembleDebug
    verify app/build/outputs/apk/debug/app-debug.apk
  else
    node scripts/check-ios.js
    "${xcode[@]}" CODE_SIGNING_ALLOWED=NO CONFIGURATION_BUILD_DIR="$tmp/unsigned" build
    verify "$tmp/unsigned/NishioGo.app/Web"
  fi
  exit 0
fi
[[ $1 == sign && $STAGE == test ]]
if [[ $PLATFORM == android ]]; then
  : "${STORE_B64:?}" "${NISHIOGO_KEYSTORE_PASSWORD:?}" "${NISHIOGO_KEY_ALIAS:?}" "${NISHIOGO_KEY_PASSWORD:?}"
  export NISHIOGO_KEYSTORE_FILE="$tmp/upload.jks"
  trap 'rm -f "$NISHIOGO_KEYSTORE_FILE"' EXIT
  printf %s "$STORE_B64" | base64 -d > "$NISHIOGO_KEYSTORE_FILE"
  unset STORE_B64
  sed -i "s/^        versionCode = 1$/        versionCode = $BUILD/" app/build.gradle.kts
  grep -Fxq "        versionCode = $BUILD" app/build.gradle.kts
  bash gradlew --no-daemon bundleRelease
  cp app/build/outputs/bundle/release/app-release.aab "$tmp/mobile.aab"
  jarsigner -verify "$tmp/mobile.aab" > "$tmp/signature.txt"
  grep -Fq 'jar verified.' "$tmp/signature.txt"
  verify "$tmp/mobile.aab"
  exit 0
fi
: "${TEAM:?}" "${CERT:?}" "${PASSWORD:?}" "${PROFILE:?}"
kc="$tmp/mobile.keychain-db"
pass=$(openssl rand -hex 24)
trap 'security delete-keychain "$kc" || true; rm -f "$tmp/dist.p12" "${profilePath:-}"' EXIT
printf %s "$CERT" | base64 -D > "$tmp/dist.p12"
printf %s "$PROFILE" | base64 -D > "$tmp/dist.mobileprovision"
security create-keychain -p "$pass" "$kc"
security unlock-keychain -p "$pass" "$kc"
security set-keychain-settings -lut 5400 "$kc"
security import "$tmp/dist.p12" -k "$kc" -P "$PASSWORD" -T /usr/bin/codesign
security set-key-partition-list -S apple-tool:,apple:,codesign: -s -k "$pass" "$kc" >/dev/null
security list-keychains -d user -s "$kc" login.keychain-db
unset CERT PROFILE PASSWORD
security cms -D -i "$tmp/dist.mobileprovision" > "$tmp/profile.plist"
uuid=$(plutil -extract UUID raw "$tmp/profile.plist")
[[ $uuid =~ ^[A-Fa-f0-9-]{36}$ ]]
profilePath="$HOME/Library/Developer/Xcode/UserData/Provisioning Profiles/$uuid.mobileprovision"
mkdir -p "$(dirname "$profilePath")"
mv "$tmp/dist.mobileprovision" "$profilePath"
python3 - "$TEAM" "$uuid" "$tmp/export.plist" <<'PY'
import plistlib, sys
_, team, uuid, dest = sys.argv
with open(dest, 'wb') as f:
    plistlib.dump(dict(method='app-store-connect', teamID=team, signingStyle='manual',
        manageAppVersionAndBuildNumber=False, provisioningProfiles={'jp.ricepia.nishiogo':uuid}), f)
PY
"${xcode[@]}" DEVELOPMENT_TEAM="$TEAM" CODE_SIGN_STYLE=Manual CODE_SIGN_IDENTITY="Apple Distribution" \
  PROVISIONING_PROFILE_SPECIFIER="$uuid" -archivePath "$tmp/mobile.xcarchive" archive
xcodebuild -exportArchive -archivePath "$tmp/mobile.xcarchive" -exportOptionsPlist "$tmp/export.plist" -exportPath "$tmp/export"
verify "$tmp/export/NishioGo.ipa"
