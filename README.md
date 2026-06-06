# Pomodoro Focus 50-10

Pomodoro Focus 50-10 adalah aplikasi desktop timer produktivitas untuk sesi fokus 50 menit dan istirahat 10 menit. App ini dibuat dengan React, Vite, dan Tauri, sehingga bisa berjalan sebagai aplikasi desktop Windows.

## Tujuan Repo

Repo ini berisi source code aplikasi Pomodoro desktop:

- Timer fokus 50/10.
- Notifikasi saat sesi selesai.
- Penyimpanan progress secara lokal.
- Statistik produktivitas mingguan.
- Build desktop Windows menggunakan Tauri.

## Download dan Install

### Cara paling mudah

1. Buka halaman **Releases** repo ini:
   [GitHub Releases](https://github.com/Steven-Nataniel-Kasim/Pomodoro-App/releases)
2. Download file installer Windows:
   `Pomodoro Focus 50-10_0.1.0_x64-setup.exe`
3. Jalankan file installer tersebut.
4. Setelah selesai, buka aplikasi **Pomodoro Focus 50-10** dari Start Menu atau shortcut aplikasi.

### Kalau belum ada file di Releases

Build installer sendiri dari source code:

```bash
npm install
npm run tauri:build
```

Installer akan muncul di folder:

```text
src-tauri/target/release/bundle/nsis/
```

File aplikasinya juga tersedia di:

```text
src-tauri/target/release/pomodoro-focus-50-10.exe
```

## Menjalankan untuk Development

Pastikan sudah install:

- Node.js
- Rust
- Tauri prerequisites untuk Windows

Lalu jalankan:

```bash
npm install
npm run tauri:dev
```

Untuk menjalankan versi web saja:

```bash
npm run dev
```

## Build

Build frontend:

```bash
npm run build
```

Build aplikasi desktop:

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

## Catatan

Aplikasi ini menyimpan data secara lokal di perangkat pengguna. Tidak perlu login dan tidak membutuhkan koneksi internet untuk memakai timer setelah aplikasi terpasang.
