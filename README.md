# Netlify Launcher

Cross-platform app-library preview for Windows and Android. The product name displayed to users is **Netlify Launcher**.

## Current preview
- Dark blue and violet application-grid interface inspired by the supplied references.
- Search and category filters, Discover / My Apps / Games / Updates sections.
- Netlify Health demo entry and placeholder catalog entries.
- Windows desktop shell using Electron.
- Android wrapper using Capacitor.
- Login intentionally postponed until the UI and installation flow are approved.

## Run the web preview

```bash
npm install
npm run dev
```

## Run the Windows desktop app

```bash
npm run electron:dev
```

## Build Android locally

```bash
npm install
npx cap add android
npm run build
npx cap sync android
npx cap open android
```

## Get test builds

Open the repository Actions tab and run **Build Netlify Launcher**. The workflow uploads a Windows NSIS installer and Android debug APK as downloadable artifacts.

## Next implementation steps
The catalog is demo data in `src/App.tsx`. Real downloadable packages and app manifests must be added before production distribution. Windows native-app launching requires a trusted manifest and installed executable path. Android cannot silently install other APKs; Android displays its own user-controlled confirmation and may require the user to allow installs from this source. Games remain a separate section. The included `public/logo.svg` is a temporary icon concept and can be replaced with final artwork.
