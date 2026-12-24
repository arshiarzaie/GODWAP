#!/usr/bin/env bash
set -euo pipefail

# GODWAP — Linux Desktop Installer (AppImage / Local Electron Build)
# Built by https://holop.ir

APP_NAME="GODWAP"
APP_ID="godwap"
INSTALL_DIR="${HOME}/.local/share/godwap"
BIN_DIR="${HOME}/.local/bin"
DESKTOP_DIR="${HOME}/.local/share/applications"
ICON_DIR="${HOME}/.local/share/icons/hicolor/512x512/apps"

echo "=========================================="
echo "  Installing ${APP_NAME} on Linux"
echo "  Built by https://holop.ir"
echo "=========================================="

mkdir -p "${INSTALL_DIR}" "${BIN_DIR}" "${DESKTOP_DIR}" "${ICON_DIR}"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Option 1: Pass a GitHub repo slug (e.g., ./install-linux.sh username/godwap) to download the prebuilt AppImage
REPO_SLUG="${1:-}"
if [[ -n "${REPO_SLUG}" ]]; then
  echo "[1/3] Fetching latest Linux AppImage from GitHub Releases (${REPO_SLUG})..."
  APPIMAGE_URL="https://github.com/${REPO_SLUG}/releases/latest/download/GODWAP-Linux-1.0.0-x86_64.AppImage"
  curl -fsSL "${APPIMAGE_URL}" -o "${INSTALL_DIR}/GODWAP.AppImage"
  chmod +x "${INSTALL_DIR}/GODWAP.AppImage"
  curl -fsSL "https://raw.githubusercontent.com/${REPO_SLUG}/main/public/pwa-512x512.png" -o "${ICON_DIR}/${APP_ID}.png" || true
  cat > "${BIN_DIR}/${APP_ID}" <<EOF
#!/usr/bin/env bash
exec "${INSTALL_DIR}/GODWAP.AppImage" "\$@"
EOF
  chmod +x "${BIN_DIR}/${APP_ID}"
else
  # Option 2: Build directly from cloned repository source
  if ! command -v node >/dev/null 2>&1; then
    echo "Error: Node.js 20+ is required to build from source."
    exit 1
  fi
  echo "[1/3] Installing dependencies and building ${APP_NAME}..."
  cd "${SCRIPT_DIR}"
  npm install
  npm run build
  npm install --no-save electron electron-builder
  npx electron-builder --linux AppImage --x64 --config electron-builder.yml

  BUILT_APPIMAGE="$(find "${SCRIPT_DIR}/release" -maxdepth 1 -name '*.AppImage' | head -n 1)"
  if [[ -z "${BUILT_APPIMAGE}" ]]; then
    echo "Error: AppImage was not generated in release/."
    exit 1
  fi
  cp "${BUILT_APPIMAGE}" "${INSTALL_DIR}/GODWAP.AppImage"
  chmod +x "${INSTALL_DIR}/GODWAP.AppImage"
  cp "${SCRIPT_DIR}/public/pwa-512x512.png" "${ICON_DIR}/${APP_ID}.png"
  cat > "${BIN_DIR}/${APP_ID}" <<EOF
#!/usr/bin/env bash
exec "${INSTALL_DIR}/GODWAP.AppImage" "\$@"
EOF
  chmod +x "${BIN_DIR}/${APP_ID}"
fi

echo "[2/3] Creating desktop menu entry..."
cat > "${DESKTOP_DIR}/${APP_ID}.desktop" <<EOF
[Desktop Entry]
Name=GODWAP
Comment=Interactive Multi-Language Coding Studio (Built by holop.ir)
Exec=${BIN_DIR}/${APP_ID} %U
Icon=${ICON_DIR}/${APP_ID}.png
Terminal=false
Type=Application
Categories=Development;Education;
StartupWMClass=GODWAP
EOF

chmod +x "${DESKTOP_DIR}/${APP_ID}.desktop"
update-desktop-database "${DESKTOP_DIR}" >/dev/null 2>&1 || true

echo "[3/3] Done! Launch from your app menu or run: ${BIN_DIR}/${APP_ID}"
echo "Tip: Ensure ~/.local/bin is in your PATH to launch with just 'godwap'."
