# Kamlavati Higher Secondary School - Cloudflare Pages Deployment & PWA Installation Guide

This package provides a **production-ready static web build** for the **Kamlavati Higher Secondary School Alumni Connect** (Sahupuram, Arumuganeri, Thoothukudi District, Tamil Nadu; Official Website: [khsse.com](https://khsse.com/); Principal: Mr. E. Stephen Paulasir, M.Sc., M.A., B.Ed.).

---

## 📁 Deployment Package Overview

The web deployment folder is located at:
```
cloudflare-deployment/
```
*(An identical copy is also provided in `dist/` and as a ready-to-upload zip archive `cloudflare-deployment.zip`)*

### Structure of `cloudflare-deployment/`:
- `index.html`: Main responsive portal markup with injected canonical meta, Open Graph, Twitter cards & JSON-LD Structured Data
- `style.css`: Complete styling system, glassmorphic UI, responsive layouts, and PWA banners
- `app.js`: Alumni directory logic, batch chronicler, local storage synchronization, CSV exporter, conference & chat hall
- `pwa.js`: PWA install prompt orchestrator (Chrome Desktop, Android, iOS Safari, and offline monitor)
- `sw.js`: Service worker handling offline caching, cache-first static assets, and instant updates
- `manifest.webmanifest` & `manifest.json`: Web App Manifest with app metadata, shortcuts & icons
- `_headers`: Cloudflare Pages HTTP header rules (CORS `Access-Control-Allow-Origin: *`, WebRTC media permissions, zero-cache for SW/manifest, long-term asset cache, security headers)
- `_redirects`: Cloudflare Pages SPA fallback route protection (`/* /index.html 200`) and static asset routing
- `og-preview.png` & `og-preview.jpg`: High-resolution primary social preview cards (1200x630)
- `og-preview-square.png` & `og-preview-square.jpg`: High-resolution square preview cards for WhatsApp & chat messengers (600x600)
- `logo-card.png` & `logo-card.jpg`: High-resolution official crest & logo cards (800x800)
- `icons/`: Complete high-resolution icon suite (72x72 to 512x512, maskable icons, apple-touch-icon, and SVG vectors)
- `KHSS_Database` (Google Sheets): Cloud-native master database in Google Drive under `My Drive > VIRA > Apps > Databases > Alumni > KHSS` (ID: `1PmLZ-leFa-IfcnsnTkfikMHSaAX2hLm7LbaqsHoo_Mk`)
- `KHSS_Database_Google_Sheets_Refresh_Macro.js`: Google Apps Script bidirectional sync engine

---

## 🚀 3 Ways to Deploy on Cloudflare Pages

### Option 1: Direct Upload via Web Dashboard (Recommended & Fastest — 30 Seconds)
1. Go to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and sign in.
2. In the left navigation, click **Workers & Pages**.
3. Click **Create Application** > choose the **Pages** tab.
4. Click **Upload assets**.
5. Set your Project Name to:
   ```
   khss-alumni
   ```
6. Drag and drop the **`cloudflare-deployment`** folder (or drag and drop **`cloudflare-deployment.zip`** directly).
7. Click **Deploy site**.
8. Your site goes live instantly with free automatic HTTPS/SSL at:
   ```
   https://khss-alumni.pages.dev
   ```

---

### Option 2: Deploy via Cloudflare Wrangler CLI (Command Line)
If you have Node.js / Wrangler installed, deploy with a single terminal command:
```bash
npx wrangler pages deploy cloudflare-deployment --project-name=khss-alumni
```
*(On first run, Wrangler will open your browser to authorize your Cloudflare account, then upload and deploy within seconds).*

---

### Option 3: Connect via GitHub / GitLab (Continuous Deployment)
1. Push your repository to GitHub or GitLab.
2. In Cloudflare Dashboard > **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
3. Select your repository.
4. In the build settings:
   - **Framework preset**: `None`
   - **Build command**: *(leave blank)*
   - **Build output directory**: `.` (or `cloudflare-deployment`)
5. Click **Save and Deploy**. Every Git push will automatically update your live site!

---

## 📱 Installing the PWA on Devices

### Android (Chrome / Samsung Internet / Edge)
1. Open the site URL in Google Chrome on your Android phone.
2. Tap the bottom banner **"Install KHSS Alumni App"** or tap browser menu (⋮) > **Install app** / **Add to Home screen**.
3. An app icon with the KHSS gold torch crest appears on your home screen and launches fullscreen.

### iPhone & iPad (iOS Safari)
1. Open the site in **Safari** on iOS.
2. Tap the **Share** button (box with an arrow pointing up at the bottom).
3. Scroll down and tap **Add to Home Screen**.
4. The KHSS app icon will be pinned to your home screen and open without browser chrome.

### Desktop (Google Chrome & Microsoft Edge)
1. Open the site in Chrome or Edge on Windows / Mac / Linux.
2. An **Install App** icon will appear on the right side of the URL bar (or click the **Install App** button in the top navigation).
3. Click **Install**. The app opens in its own window like a native desktop app.
