# GODWAP — The Power of Independent Creation

> آزمایشگاه تعاملی کدنویسی دوزبانه (**فارسی / English**) و آفلاین برای **Python, JavaScript, TypeScript, Go, Rust**، زمین بازی موشک (۲۴ مرحله)، ۳۶ درس آکادمی، ۹ آزمون فصلی و ۳۶ چالش بدون هوش مصنوعی.  
> **ساخته‌شده توسط [holop.ir](https://holop.ir)** · کدها صرفاً برای مشاهده و ارزیابی پورتفولیو منتشر شده‌اند (查看 LICENSE)

---

## دانلود و نصب رایگان روی همه دستگاه‌ها

پس از انتشار اولین نسخه (با زدن یک تگ مثل `v1.0.0`)، فایل‌های نصب به‌صورت خودکار در بخش **Releases** گیت‌هاب ساخته می‌شوند:

| پلتفرم / Platform | فرمت نصب | روش نصب / لینک دانلود |
| :--- | :--- | :--- |
| **Windows (10/11)** | `.exe` (Setup & Portable) | [دانلود از GitHub Releases](https://github.com/arshiarzaie/GODWAP/releases/latest) یا اجرای `build-windows-exe.bat` |
| **Linux (Ubuntu/Debian/Arch/Fedora)** | `.AppImage` / `.deb` | دستور ترمینال زیر یا [دانلود از Releases](https://github.com/arshiarzaie/GODWAP/releases/latest) |
| **macOS (Apple Silicon & Intel)** | `.dmg` / `.zip` | [دانلود از GitHub Releases](https://github.com/arshiarzaie/GODWAP/releases/latest) |
| **Android (APK / TWA)** | Android TWA | نصب مستقیم از مرورگر (PWA) یا ساخت APK از روی `twa-manifest.json` |
| **iPhone / iPad (iOS)** | PWA (Safari) | باز کردن سایت در Safari ← Share ← **Add to Home Screen** |
| **Web (هر مرورگری)** | PWA آفلاین | باز کردن لینک **GitHub Pages** ← زدن **Install App** |

---

## نصب سریع لینوکس با چند خط دستور در ترمینال

### روش اول: دانلود و نصب خودکار آخرین نسخه (بدون نیاز به Node.js)

```bash
git clone https://github.com/arshiarzaie/GODWAP.git && cd godwap
chmod +x install-linux.sh && ./install-linux.sh arshiarzaie/GODWAP
```

### روش دوم: کلون، بیلد و نصب مستقیم از سورس در لینوکس (نیازمند Node.js 20+)

```bash
git clone https://github.com/arshiarzaie/GODWAP.git && cd godwap
chmod +x install-linux.sh && ./install-linux.sh
```

> پس از اتمام، برنامه به منوی سیستم (Desktop Menu) اضافه می‌شود و از ترمینال با `~/.local/bin/godwap` (یا دستور `godwap`) قابل اجراست.

### اجرای سریع تحت وب بدون نصب دسکتاپ (روی لینوکس / مک / ویندوز):

```bash
git clone https://github.com/arshiarzaie/GODWAP.git && cd godwap && npm install && npm run build && npm run preview -- --host
```

---

## ساخت فایل اجرایی ویندوز (`.exe`) روی سیستم شخصی

1. [Node.js 22 LTS](https://nodejs.org) را نصب کنید.
2. روی فایل **`build-windows-exe.bat`** در ریشه پروژه دابل‌کلیک کنید تا فایل‌های `GODWAP-Setup-1.0.0.exe` و `GODWAP-Portable-1.0.0.exe` داخل پوشه `release/` ساخته شوند.

---

## فعال‌سازی نسخه وب رایگان (PWA) و تبدیل به اپلیکیشن اندروید (TWA)

### ۱. فعال‌سازی GitHub Pages (برای PWA رایگان موبایل و دسکتاپ)
1. در مخزن گیت‌هاب خود به مسیر **Settings → Pages** بروید.
2. در بخش **Build and deployment** گزینه **Source** را روی **GitHub Actions** بگذارید.
3. ورک‌فلو `Deploy PWA to GitHub Pages` به‌صورت خودکار نسخه PWA آفلاین را منتشر می‌کند.

### ۲. ساخت فایل اندروید TWA (`.apk` / `.aab`)
این مخزن شامل `twa-manifest.json`، فایل `public/.well-known/assetlinks.json` و ورک‌فلو آماده `.github/workflows/build-android-twa.yml` است:
- می‌توانید از تب **Actions → Build Android TWA APK → Run workflow** آدرس PWA خود را بدهید تا خروجی Android TWA تولید شود، یا روی سیستم خود اجرا کنید:

```bash
npm install -g @bubblewrap/cli
bubblewrap build
```

---

## ساخت با عشق توسط [holop.ir](https://holop.ir)

این پروژه تحت مجوز **MIT** منتشر شده تا همه بتوانند به‌صورت رایگان از آن برای یادگیری و آموزش برنامه‌نویسی استفاده کنند.

---

## English Overview

**GODWAP** is a free, open-source, offline-first bilingual coding academy and playground (**Persian RTL / English LTR**) supporting **Python, JavaScript, TypeScript, Go, and Rust** right in the browser or as an installable desktop/mobile app.

- **Built by [holop.ir](https://holop.ir)** under the **MIT License**.
- **Desktop**: Windows (`.exe`), Linux (`.AppImage` / `.deb`), macOS (`.dmg` / `.zip`) via `electron-builder.yml` & `.github/workflows/build-windows-exe.yml`.
- **Web & Mobile**: Installable **PWA** (`vite-plugin-pwa`) + **Android TWA** config (`twa-manifest.json` & `.github/workflows/build-android-twa.yml`).
