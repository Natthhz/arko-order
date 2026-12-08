# ARKO-ORDER

Aplikasi pemesanan makanan dan minuman berbasis web untuk **Warkop Arko**. Pelanggan scan QR di meja, memilih menu, membayar dengan QRIS, lalu mengambil pesanan di counter. Dapur memantau pesanan masuk lewat layar KDS (Kitchen Display System).

> **Status:** prototipe. Data menu masih dummy dan pembayaran QRIS masih simulasi (belum terhubung ke payment gateway atau backend).

## Fitur

**Pelanggan (tampilan HP)**
- Landing page setelah scan QR meja, nomor meja otomatis terbaca dari URL
- Daftar menu dengan pencarian dan filter kategori (Kopi, Makanan, Camilan)
- Bottom sheet detail item: pilih suhu, level manis (khusus kategori Kopi), catatan untuk dapur, dan jumlah
- Keranjang dengan variasi pesanan terpisah (mis. Kopi Susu Dingin dan Kopi Susu Panas)
- Pembayaran QRIS (dummy) dengan hitung mundur 15 menit
- Halaman status pesanan

**Dapur (tampilan tablet)**
- Papan KDS dengan status: Baru Masuk, Diproses, Siap Diambil, dan riwayat
- Pesanan pelanggan langsung muncul di KDS

## Teknologi

- [React](https://react.dev) + TypeScript
- [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com) untuk navigasi
- [Zustand](https://zustand-demo.pmnd.rs) untuk state keranjang dan pesanan
- [qrcode.react](https://github.com/zpao/qrcode.react) untuk kode QR pembayaran

## Persyaratan

- [Node.js](https://nodejs.org) versi 18 atau lebih baru (disarankan versi LTS)
- npm (sudah termasuk saat menginstal Node.js)
- [Git](https://git-scm.com) (untuk clone repository)

Cek versi yang terpasang:

```bash
node -v
npm -v
```

## Instalasi

```bash
# 1. Clone repository
git clone https://github.com/USERNAME/arko-order.git

# 2. Masuk ke folder proyek
cd arko-order

# 3. Install semua dependensi
npm install
```

Ganti `USERNAME` dengan username GitHub pemilik repository.

Jika `npm install` belum mencakup semua paket, pasang paket berikut secara manual:

```bash
npm install react-router-dom zustand qrcode.react
```

## Menjalankan

```bash
npm run dev
```

Buka alamat yang tampil di terminal (biasanya `http://localhost:5173`).

Perintah lain:

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Membuat versi produksi di folder `dist/` |
| `npm run preview` | Melihat hasil build secara lokal |
| `npm run lint` | Mengecek kode dengan ESLint |

## Cara Penggunaan

### Alur pelanggan

1. Buka `http://localhost:5173/?meja=07` (angka `07` = nomor meja). Alamat ini yang nantinya dijadikan QR code di setiap meja.
2. Klik **Mulai Pesan**.
3. Di halaman menu, klik **Tambah** pada item. Atur pilihan di bottom sheet lalu klik **Tambah · Rp ...**.
4. Klik **Lihat Keranjang**, periksa pesanan, lalu klik **Bayar dengan QRIS**.
5. Di halaman pembayaran, klik **Cek Status Pembayaran** (simulasi pembayaran berhasil).
6. Pantau status pesanan sampai **Siap Diambil**, lalu ambil di counter.

### Alur dapur

1. Buka `http://localhost:5173/kds` di tablet atau tab lain.
2. Pesanan baru muncul di kolom **Baru Masuk**.
3. Geser status pesanan: Baru → Diproses → Siap Diambil → Selesai.
4. Perubahan status terbaca di halaman status pelanggan (lihat catatan sinkronisasi di bawah).

### Daftar halaman

| Alamat | Halaman |
|---|---|
| `/` | Landing (tujuan QR meja, contoh `/?meja=07`) |
| `/menu` | Daftar menu |
| `/cart` | Keranjang |
| `/payment` | Pembayaran QRIS |
| `/status` | Status pesanan |
| `/kds` | Layar dapur |

## Struktur Proyek

```
arko-order/
├── public/
│   └── images/            # Foto menu dan logo
└── src/
    ├── components/
    │   ├── customer/      # CartBar, MenuItem, ItemDetailSheet, Stepper
    │   ├── kds/           # TicketCard
    │   └── ui/            # Badge, Button, Card
    ├── lib/
    │   ├── mockData.ts    # Data menu dan pesanan dummy
    │   └── table.ts       # Pembaca nomor meja dari QR
    ├── pages/             # Landing, Menu, Cart, Payment, OrderStatus, KDS
    ├── store/             # useCartStore, useOrderStore (Zustand)
    ├── App.tsx            # Routing
    ├── main.tsx
    └── index.css
```

## Mengubah Data

### Menu

Edit array `menuItems` di `src/lib/mockData.ts`:

```ts
{
  id: "kopi-susu",
  name: "Kopi Susu",
  description: "Kopi dengan susu kental manis",
  price: 12000,
  category: "Kopi",
  image: "/images/kopi-susu.jpg",
}
```

### Foto menu dan logo

Letakkan file gambar di `public/images/` sesuai nama di `image`, contoh `public/images/kopi-susu.jpg`. Logo memakai `public/images/logo.png`. Jika gambar belum ada, aplikasi menampilkan huruf pertama nama menu sebagai pengganti.

### Pilihan suhu dan level manis

Diatur di `src/pages/Menu.tsx` (konstanta `COFFEE_TEMPERATURES` dan `COFFEE_SWEETNESS`). Pilihan ini hanya muncul untuk kategori Kopi.

### Biaya layanan

Ubah `SERVICE_FEE` di `src/lib/mockData.ts`.

## Membuat QR Code Meja

Buat satu QR per meja yang mengarah ke alamat aplikasi dengan parameter nomor meja:

```
https://alamat-aplikasi-kamu.com/?meja=01
https://alamat-aplikasi-kamu.com/?meja=02
...
```

Gunakan generator QR gratis apa pun. Saat dipindai, nomor meja otomatis tampil di landing, menu, keranjang, dan tiket dapur.

## Catatan Penting

- **Pembayaran masih simulasi.** Tombol *Cek Status Pembayaran* langsung menganggap pembayaran berhasil. Untuk produksi, sambungkan ke payment gateway QRIS.
- **Data hanya tersimpan di browser** (localStorage). Sinkronisasi pelanggan dan KDS hanya berjalan antar tab di browser yang sama. Untuk beda perangkat (HP pelanggan dan tablet dapur), dibutuhkan backend, misalnya Firebase, Supabase, atau API sendiri.
- Mengosongkan data situs di browser akan mereset pesanan ke data dummy awal.

## Deploy

Hasil `npm run build` ada di folder `dist/` dan bisa diunggah ke hosting statis seperti Vercel, Netlify, atau Cloudflare Pages. Karena memakai React Router, aktifkan pengalihan semua rute ke `index.html` (di Vercel dan Netlify biasanya sudah otomatis atau lewat satu file konfigurasi).

## Pemecahan Masalah

| Masalah | Solusi |
|---|---|
| `npm: command not found` | Install Node.js dari nodejs.org, lalu buka ulang terminal |
| Error `Cannot find module ...` | Jalankan `npm install` di folder `arko-order` |
| Port 5173 sudah dipakai | Vite otomatis memakai port lain, lihat alamat di terminal |
| Gambar menu tidak muncul | Pastikan nama file di `public/images/` sama persis dengan di `mockData.ts` |
| Halaman kosong setelah refresh di hosting | Aktifkan pengalihan semua rute ke `index.html` |
| Data pesanan lama masih muncul | Hapus data situs di browser (DevTools → Application → Local Storage) |

## Lisensi

Proyek pribadi untuk Warkop Arko. Tentukan lisensi sesuai kebutuhan sebelum dipublikasikan.
