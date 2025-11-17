# 💰 Bitcoin UT

Aplikasi *mobile* hibrid yang dibangun dengan Vue 3, Ionic, dan Capacitor untuk melacak harga *cryptocurrency* secara real-time dari CoinLore API.

-----

## 📋 Deskripsi

**Bitcoin UT** adalah aplikasi yang memungkinkan pengguna melihat peringkat, simbol, dan harga dalam USD dari berbagai mata uang kripto. Aplikasi ini fokus pada pengalaman pengguna yang bersih dan responsif, dengan implementasi fitur *loading state* dan notifikasi.

-----

## ✨ Fitur Utama

  * **Pelacakan Harga Kripto:** Menampilkan daftar *cryptocurrency* teratas dengan peringkat, nama, simbol, dan harga dalam USD.
  * **Refresh Data:** Tombol untuk memperbarui data harga kripto secara manual.
  * **Notifikasi Pengguna:** Menggunakan SweetAlert2 untuk menampilkan notifikasi pop-up saat *refresh* data berhasil.
  * **Penanganan *State***: Menampilkan *initial state* dan *loading state* saat mengambil data.
  * **Desain Responsif:** Dibangun dengan Ionic/Vue untuk pengalaman yang mulus di berbagai perangkat *mobile*.

-----

## 🛠️ Teknologi yang Digunakan

  * **Framework Aplikasi:** [Vue 3](https://vuejs.org/)
  * **UI/UX:** [Ionic Framework](https://ionicframework.com/) (^8.0.0)
  * **Aplikasi Hibrida:** [Capacitor](https://capacitorjs.com/) (^7.4.4)
  * **Bahasa:** [TypeScript](https://www.typescriptlang.org/) (\~5.9.0)
  * **Build Tool:** [Vite](https://vitejs.dev/) (^5.0.0)
  * **HTTP Client:** [Axios](https://axios-http.com/) (^1.13.2)
  * **Testing:** [Vitest](https://vitest.dev/) (^0.34.6) untuk Unit Testing dan [Cypress](https://www.cypress.io/) (^13.5.0) untuk E2E Testing
  * **Icon:** [Ionicons](https://ionic.io/ionicons) (^7.0.0)
  * **Alerts:** [SweetAlert2](https://sweetalert2.github.io/) (^11.26.3)

-----

## 🚀 Instalasi

Untuk menjalankan proyek ini secara lokal, ikuti langkah-langkah berikut:

### Prasyarat

  * [Node.js](https://nodejs.org/en/) (disarankan versi 18 atau lebih baru)
  * [npm](https://www.npmjs.com/) atau [Yarn](https://yarnpkg.com/) atau [pnpm](https://pnpm.io/)

### Langkah-langkah

1.  **Kloning Repositori:**

    ```bash
    git clone [URL_REPOSITORI_ANDA]
    cd crptyo-harga
    ```

2.  **Instal Dependensi:**

    ```bash
    npm install
    # atau
    yarn install
    # atau
    pnpm install
    ```

3.  **Jalankan Aplikasi untuk Pengembangan (Web):**

    ```bash
    npm run dev
    ```

    Aplikasi akan tersedia di `http://localhost:5173`.

4.  **Menjalankan di Android (Membutuhkan Android Studio/SDK):**

    ```bash
    npm run android
    ```

    Skrip ini akan membangun proyek web, menyalin aset ke Android, dan menjalankan aplikasi di emulator atau perangkat yang terhubung.

-----

## 📜 Script Tersedia

Dalam direktori proyek, Anda dapat menjalankan *script* yang telah ditentukan:

| Script | Perintah | Deskripsi |
| :--- | :--- | :--- |
| `dev` | `vite` | Menjalankan aplikasi dalam mode pengembangan di lingkungan web. |
| `build` | `vue-tsc && vite build` | Mengkompilasi TypeScript dan membangun proyek untuk produksi. |
| `preview` | `vite preview` | Menyajikan *build* produksi secara lokal. |
| `test:e2e` | `cypress run` | Menjalankan tes *End-to-End* Cypress. |
| `test:unit` | `vitest` | Menjalankan tes unit Vitest. |
| `lint` | `eslint .` | Menjalankan linter untuk memeriksa kode. |
| `android` | `ionic capacitor run android -l --external` | Membangun dan menjalankan aplikasi di Android dengan *live reload*. |

-----

## 📁 Struktur Proyek

Struktur direktori utama proyek adalah sebagai berikut:

```
.
├── android/                   # Proyek Android Capacitor
├── cypress.config.ts          # Konfigurasi Cypress
├── icons/                     # Berbagai ikon aplikasi (webp)
├── node_modules/
├── public/
├── src/
│   ├── main.ts                # Entri utama Vue dan inisialisasi Ionic
│   ├── router/                # Konfigurasi Vue Router
│   ├── services/              # Logika fetching data API (CryptoService)
│   ├── theme/                 # Styling global (CSS)
│   ├── views/                 # Komponen utama/Halaman (HomePage.vue)
│   └── vite-env.d.ts
├── tests/
│   ├── e2e/
│   └── unit/
├── .eslintrc.cjs
├── .gitignore
├── capacitor.config.ts        # Konfigurasi Capacitor
├── ionic.config.json          # Konfigurasi Ionic
├── package.json               # Daftar dependensi dan scripts
├── tsconfig.json
└── vite.config.ts             # Konfigurasi Vite
```

-----

## 🧑‍💻 Kontributor

Proyek ini dibuat dan dikembangkan oleh:
**M. Riki Hidayat - 044713922**
