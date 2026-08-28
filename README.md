# BukuKita — CRUD Buku

Aplikasi CRUD sederhana untuk mengelola data **Buku** (judul, penulis, tahun terbit) dengan stack modern:

- **Frontend:** Svelte 4 + Vite + Tailwind CSS (UI bernuansa developer-security ala Snyk)
- **Backend:** Node.js + Express
- **ORM:** Sequelize
- **Database:** SQLite

Fitur: Create, Read, Update, Delete lengkap.

## Struktur

```
crud-buku/
├── backend/          # API Express + Sequelize + SQLite (port 4001)
│   └── src/
│       ├── server.js           # routes & entrypoint
│       ├── db.js               # koneksi + sinkronisasi
│       └── models/Buku.js      # model Buku
└── frontend/         # Svelte + Vite + Tailwind (port 5174)
    └── src/
        ├── App.svelte          # UI CRUD
        ├── main.js
        └── app.css             # Tailwind entry
```

## Cara Menjalankan

### Backend
```bash
cd backend
npm install
npm start        # berjalan di http://localhost:4001
```

### Frontend
```bash
cd frontend
npm install
npm run dev      # berjalan di http://localhost:5174
```

Frontend mem-proxy `/api` ke backend `http://localhost:4001`, jadi cukup akses
http://localhost:5174 dari browser.

> Catatan: sesuaikan `PORT` di `backend/src/server.js` dan `target` di
> `frontend/vite.config.js` bila port tersebut terpakai aplikasi lain.

## API

| Method | Endpoint       | Deskripsi                |
|--------|----------------|--------------------------|
| POST   | `/api/buku`    | Tambah buku              |
| GET    | `/api/buku`    | Ambil semua buku         |
| GET    | `/api/buku/:id`| Ambil satu buku          |
| PUT    | `/api/buku/:id`| Perbarui buku            |
| DELETE | `/api/buku/:id`| Hapus buku               |

Contoh payload `POST /api/buku`:
```json
{ "judul": "Laskar Pelangi", "penulis": "Andrea Hirata", "tahun_terbit": 2005 }
```