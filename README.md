# Sistem Informasi Manajemen Paskibraka (SIM-Paskibraka) Kota Serang 2026

![Platform](https://img.shields.io/badge/Platform-Google%20Apps%20Script-34A853?logo=googleappsscript&logoColor=white)
![Data Store](https://img.shields.io/badge/Data-Google%20Sheets-0F9D58?logo=googlesheets&logoColor=white)
![Runtime](https://img.shields.io/badge/Runtime-V8-FBBC04?logo=googlechrome&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A518-339933?logo=nodedotjs&logoColor=white)
![clasp](https://img.shields.io/badge/clasp-2.x-4285F4?logo=googlecloud&logoColor=white)
![Status](https://img.shields.io/badge/Status-Development-1f6feb)
![Domain](https://img.shields.io/badge/Domain-Kepaskibrakaan%20Kota%20Serang-0A66C2)

Sistem ini dirancang untuk mendukung operasional pembinaan dan manajemen Paskibraka Kota Serang tahun 2026 menggunakan **Google Apps Script (GAS)** dan **Google Sheets** sebagai platform inti.

## Daftar Isi

1. [Ringkasan](#ringkasan)
2. [Fitur Utama](#fitur-utama)
3. [Arsitektur Solusi](#arsitektur-solusi)
4. [Prasyarat](#prasyarat)
5. [Setup Awal Lokal dengan clasp](#setup-awal-lokal-dengan-clasp)
6. [Login ke clasp](#login-ke-clasp)
7. [Clone Project GAS yang Sudah Ada](#clone-project-gas-yang-sudah-ada)
8. [Workflow Harian Pengembangan](#workflow-harian-pengembangan)
9. [Rekomendasi Struktur Repository](#rekomendasi-struktur-repository)
10. [Keamanan dan Tata Kelola](#keamanan-dan-tata-kelola)
11. [Roadmap Implementasi](#roadmap-implementasi)

## Ringkasan

**SIM-Paskibraka Kota Serang 2026** adalah sistem informasi operasional untuk:

- Digitalisasi absensi dan kehadiran peserta.
- Monitoring progres fisik calon Paskibraka (Caprov).
- Otomasi notifikasi ke kanal WhatsApp Gateway.
- Manajemen tugas harian/mingguan pembina, pelatih, dan panitia.

Target utama sistem ini adalah meningkatkan akurasi data, kecepatan tindak lanjut, dan visibilitas kinerja lintas tim.

## Fitur Utama

### 1) Absensi Geolokasi

- Pencatatan kehadiran berbasis lokasi (latitude/longitude).
- Validasi radius titik latihan/upacara.
- Timestamp otomatis dan histori kehadiran.
- Rekap presensi berbasis Google Sheets.

### 2) Notifikasi WhatsApp Gateway

- Pengiriman pengingat jadwal latihan.
- Notifikasi keterlambatan/ketidakhadiran.
- Broadcast informasi penting ke peserta dan wali.
- Integrasi via Webhook/API WhatsApp pihak ketiga.

### 3) Pencatatan Progres Fisik Caprov

- Input indikator fisik berkala (mis. lari, push-up, sit-up, ketahanan).
- Penyimpanan histori progres per individu.
- Identifikasi tren peningkatan/penurunan performa.

### 4) Dashboard Manajemen Tugas

- Daftar tugas terstruktur per peran/tim.
- Status pekerjaan (To Do, On Progress, Done).
- Ringkasan capaian mingguan untuk evaluasi.

## Arsitektur Solusi

```mermaid
flowchart LR
    A[Pengguna: Pembina/Pelatih/Panitia] --> B[Google Apps Script Web App]
    B --> C[(Google Sheets\nMaster Data & Log)]
    B --> D[WhatsApp Gateway API]
    B --> E[Apps Script Triggers\nTime-driven/Event-driven]
    E --> B
```

### Komponen Inti

- **Frontend sederhana**: Form/antarmuka berbasis GAS Web App.
- **Business logic**: Google Apps Script (V8 runtime).
- **Data layer**: Google Sheets per modul (Absensi, Progres, Tugas, Log).
- **Integrasi eksternal**: API WhatsApp Gateway.

## Prasyarat

Pastikan lingkungan lokal sudah memiliki:

- Node.js LTS (disarankan versi 18 ke atas).
- npm (otomatis bersama Node.js).
- Akun Google dengan akses ke project GAS target.
- Project Apps Script sudah dibuat di browser (standalone atau bound ke Sheet).

## Setup Awal Lokal dengan clasp

> Jalankan seluruh perintah berikut dari folder project lokal.

### A. Inisialisasi Project Node.js

```bash
npm init -y
```

### B. Install clasp Secara Global

```bash
npm install -g @google/clasp
```

### C. Install clasp Secara Lokal (Dev Dependency)

```bash
npm install --save-dev @google/clasp
```

### D. Verifikasi Instalasi

```bash
clasp --version
npx clasp --version
```

### E. (Opsional tapi Direkomendasikan) Tambahkan Script npm

Tambahkan ke `package.json`:

```json
{
  "scripts": {
    "clasp:login": "clasp login",
    "clasp:status": "clasp status",
    "clasp:pull": "clasp pull",
    "clasp:push": "clasp push",
    "clasp:open": "clasp open",
    "clasp:deploy": "clasp deploy"
  }
}
```

## Login ke clasp

### Metode Standar (Membuka Browser Otomatis)

```bash
clasp login
```

Atau jika memakai instalasi lokal:

```bash
npx clasp login
```

### Metode Fallback (Server/Remote tanpa Browser Lokal)

```bash
clasp login --no-localhost
```

Langkahnya:

1. Jalankan perintah di atas.
2. Buka URL verifikasi yang ditampilkan terminal.
3. Login dengan akun Google yang memiliki akses project GAS.
4. Salin kode verifikasi.
5. Tempel kode ke terminal.

### Cek Status Login

```bash
clasp status
```

## Clone Project GAS yang Sudah Ada

### 1. Ambil Script ID dari Browser

Di editor Apps Script, URL umumnya berbentuk:

```text
https://script.google.com/home/projects/SCRIPT_ID/edit
```

Bagian `SCRIPT_ID` adalah ID yang digunakan untuk clone.

### 2. Clone ke Folder Lokal Saat Ini

```bash
clasp clone SCRIPT_ID_ANDA
```

Atau versi lokal:

```bash
npx clasp clone SCRIPT_ID_ANDA
```

Perintah ini akan:

- Mengunduh source GAS ke folder lokal.
- Membuat file konfigurasi `.clasp.json`.
- Menyiapkan sinkronisasi dua arah (`pull`/`push`).

### 3. Sinkronisasi Lanjutan

```bash
clasp pull
clasp push
```

## Workflow Harian Pengembangan

### Rekomendasi Alur

1. `clasp pull` sebelum mulai kerja.
2. Edit kode secara lokal (VS Code).
3. Uji fungsi dan validasi logika.
4. `clasp push` untuk kirim perubahan.
5. Buat versi/deploy bila diperlukan.

### Perintah Penting

```bash
clasp open
clasp logs
clasp deployments
clasp deploy
```

## Rekomendasi Struktur Repository

```text
sim-paskibraka-serang/
|- src/
|  |- attendance/
|  |- progress/
|  |- task-dashboard/
|  |- whatsapp/
|  |- utils/
|- appsscript.json
|- .clasp.json
|- .claspignore
|- package.json
|- README.md
```

## Keamanan dan Tata Kelola

- Jangan commit token, secret, atau kredensial API WhatsApp.
- Gunakan properti script (`PropertiesService`) untuk konfigurasi sensitif.
- Terapkan kontrol akses berbasis peran pada antarmuka dan data.
- Simpan log aktivitas penting untuk audit internal.

## Roadmap Implementasi

1. **Fase 1 - Fondasi Data**: desain sheet master, struktur modul, dan validasi data.
2. **Fase 2 - Absensi Geolokasi**: form kehadiran, validasi radius, dan rekap otomatis.
3. **Fase 3 - Integrasi WhatsApp**: webhook pengiriman notifikasi dan retry mechanism.
4. **Fase 4 - Progres Fisik**: scoring, histori per peserta, dan ringkasan evaluasi.
5. **Fase 5 - Dashboard Tugas**: visualisasi status tugas dan monitoring lintas tim.
6. **Fase 6 - Stabilitas & Operasional**: hardening, observability, SOP operasional.

---

Dokumen ini berfungsi sebagai baseline teknis untuk setup dan pengembangan awal SIM-Paskibraka Kota Serang 2026.