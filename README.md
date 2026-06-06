# Pomodoro Focus 50-10

Pomodoro Focus 50-10 is a desktop productivity timer for 50-minute focus sessions and 10-minute breaks. The app is built with React, Vite, and Tauri, so it can run as a native desktop application on Windows.

## Repository Purpose

This repository contains the source code for the Pomodoro desktop app:

- 50/10 focus timer.
- Notifications when a session ends.
- Local progress storage.
- Weekly productivity statistics.
- Windows desktop builds using Tauri.

## Download and Install

### Easiest Way

1. Open the **Releases** page:
   [GitHub Releases](https://github.com/Steven-Nataniel-Kasim/Pomodoro-App/releases)
2. Download the Windows installer:
   `Pomodoro Focus 50-10_0.1.0_x64-setup.exe`
3. Run the installer.
4. After installation, open **Pomodoro Focus 50-10** from the Start Menu or app shortcut.

### If There Is No Release Yet

You can build the installer from source:

```bash
npm install
npm run tauri:build
```

The installer will be generated in:

```text
src-tauri/target/release/bundle/nsis/
```

The standalone app executable is also available at:

```text
src-tauri/target/release/pomodoro-focus-50-10.exe
```

## Development

Make sure you have installed:

- Node.js
- Rust
- Tauri prerequisites for Windows

Then run:

```bash
npm install
npm run tauri:dev
```

To run only the web version:

```bash
npm run dev
```

## Build

Build the frontend:

```bash
npm run build
```

Build the desktop app:

```bash
npm run tauri:build
```

## Tech Stack

- React
- TypeScript
- Vite
- Tauri
- Tailwind CSS
- Recharts

## Notes

This app stores data locally on the user's device. No login is required, and the timer can be used without an internet connection after the app is installed.
