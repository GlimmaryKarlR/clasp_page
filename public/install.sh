#!/usr/bin/env bash
# ClaspShell one-line installer for macOS / Linux.
# Usage: curl -fsSL https://raw.githubusercontent.com/GlimmaryKarlR/ClaspOs-Releases/main/install.sh | bash
set -euo pipefail

RELEASES="https://github.com/GlimmaryKarlR/ClaspOs-Releases/releases/latest/download"
VERSION="${CLASPOS_VERSION:-}"
INSTALL_DIR="${CLASPOS_INSTALL_DIR:-$HOME/.claspos}"
BIN_DIR="$INSTALL_DIR/bin"

info() { printf '\033[0;34m▸\033[0m %s\n' "$*"; }
ok()   { printf '\033[0;32m✓\033[0m %s\n' "$*"; }
warn() { printf '\033[0;33m!\033[0m %s\n' "$*"; }
err()  { printf '\033[0;31m✗\033[0m %s\n' "$*" >&2; exit 1; }

command -v curl >/dev/null 2>&1 || err "curl is required"
command -v unzip >/dev/null 2>&1 || err "unzip is required"

OS="$(uname -s)"
ARCH="$(uname -m)"
case "$OS" in
  Darwin) PLATFORM="mac" ;;
  Linux)  PLATFORM="linux" ;;
  *) err "Unsupported OS: $OS" ;;
esac

case "$ARCH" in
  arm64|aarch64) ARCH_NAME="arm64" ;;
  x86_64|amd64)  ARCH_NAME="x64" ;;
  *) err "Unsupported architecture: $ARCH" ;;
esac

# Resolve the exact version from the latest release. GitHub's
# /releases/latest/download/ endpoint requires the exact asset filename, and
# our assets are versioned — so a versionless name like ClaspOs--mac-intel.dmg
# would 404. Ask the API for the tag, then build the real filename.
if [ -z "$VERSION" ]; then
  VERSION=$(curl -fsSL "https://api.github.com/repos/GlimmaryKarlR/ClaspOs-Releases/releases/latest" \
    | tr -d '\n' | sed -n 's/.*"tag_name"[[:space:]]*:[[:space:]]*"v\([^"]*\)".*/\1/p')
fi
[ -n "$VERSION" ] || err "Could not determine the latest ClaspOS version"
BASE="https://github.com/GlimmaryKarlR/ClaspOs-Releases/releases/download/v${VERSION}"

case "$PLATFORM" in
  mac)
    if [ "$ARCH_NAME" = "arm64" ]; then ASSET="ClaspOs-${VERSION}-mac-applesilicon.dmg"; else ASSET="ClaspOs-${VERSION}-mac-intel.dmg"; fi
    ;;
  linux) ASSET="ClaspOs-${VERSION}-linux.AppImage" ;;
esac

info "Installing ClaspShell ($PLATFORM / $ARCH_NAME)..."
mkdir -p "$BIN_DIR"

if [ "$PLATFORM" = "mac" ]; then
  DMG="$INSTALL_DIR/$ASSET"
  info "Downloading $ASSET"
  curl -fsSL "$BASE/$ASSET" -o "$DMG" || err "Download failed"
  info "Mounting disk image"
  # hdiutil prints a variable number of checksum lines before the mount line,
  # and the volume name contains spaces ("ClaspOs 0.7.6"). Grab everything from
  # /Volumes/ to end-of-line instead of a fixed field.
  MOUNT=$(hdiutil attach "$DMG" -nobrowse -noautoopen | sed -n 's#.*\(/Volumes/.*\)$#\1#p' | tail -1)
  [ -n "$MOUNT" ] || err "Could not mount DMG"
  APP=$(find "$MOUNT" -maxdepth 2 -name "*.app" -type d | head -1)
  [ -n "$APP" ] || err "No .app found in DMG"
  rm -rf "$INSTALL_DIR/ClaspShell.app"
  cp -R "$APP" "$INSTALL_DIR/ClaspShell.app"
  hdiutil detach "$MOUNT" >/dev/null 2>&1 || true
  # Clear quarantine so first launch does not trigger Gatekeeper.
  xattr -dr com.apple.quarantine "$INSTALL_DIR/ClaspShell.app" 2>/dev/null || true
  ln -sf "$INSTALL_DIR/ClaspShell.app/Contents/MacOS/ClaspOs" "$BIN_DIR/claspshell"
  ok "Installed to $INSTALL_DIR/ClaspShell.app"
  info "Launching ClaspShell..."
  open "$INSTALL_DIR/ClaspShell.app"
else
  APPIMAGE="$INSTALL_DIR/$ASSET"
  info "Downloading $ASSET"
  curl -fsSL "$BASE/$ASSET" -o "$APPIMAGE" || err "Download failed"
  chmod +x "$APPIMAGE"
  ln -sf "$APPIMAGE" "$BIN_DIR/claspshell"
  ok "Installed to $APPIMAGE"
  info "Launching ClaspShell..."
  "$APPIMAGE" --appimage-extract-and-run >/dev/null 2>&1 &
fi

ok "Done. Add $BIN_DIR to your PATH to run 'claspshell' anywhere."
