# Wattku Website

Landing page for **Wattku**, an Android app that monitors household electricity use, predicts when the prepaid token runs out, and turns saving energy into daily missions (SDG 7).

## Pages

- `/` landing page with the promo video and the APK download
- `/panduan-instal` APK installation guide
- `/kebijakan-privasi` privacy policy

## Structure

```
index.html
panduan-instal.html
kebijakan-privasi.html
assets/      styles, script, screenshot, video, poster, favicon
unduh/       Wattku APK
vercel.json  clean URLs and download headers
```

## Deploy

Static site, no build step. Import this repository in Vercel with the framework preset set to **Other** and leave the build command empty.

## Updating the APK

Replace `unduh/Wattku-1.0.apk` (or add a new version and update the links, size, and SHA-256 in `index.html` and `panduan-instal.html`).
