const express = require('express');
const cors = require('cors');
const { sequelize, Buku, syncDatabase } = require('./db');
const fs = require('fs');
const path = require('path');

// Pastikan folder data ada
fs.mkdirSync(path.join(__dirname, '..', 'data'), { recursive: true });

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4001;

// ===== Routes CRUD Buku =====

// CREATE
app.post('/api/buku', async (req, res) => {
  try {
    const { judul, penulis, tahun_terbit } = req.body;
    if (!judul || !penulis || !tahun_terbit) {
      return res.status(400).json({ error: 'judul, penulis, dan tahun_terbit wajib diisi' });
    }
    const buku = await Buku.create({ judul, penulis, tahun_terbit });
    res.status(201).json(buku);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ (semua)
app.get('/api/buku', async (req, res) => {
  try {
    const buku = await Buku.findAll({ order: [['id', 'ASC']] });
    res.json(buku);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ (satu)
app.get('/api/buku/:id', async (req, res) => {
  try {
    const buku = await Buku.findByPk(req.params.id);
    if (!buku) return res.status(404).json({ error: 'Buku tidak ditemukan' });
    res.json(buku);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
app.put('/api/buku/:id', async (req, res) => {
  try {
    const buku = await Buku.findByPk(req.params.id);
    if (!buku) return res.status(404).json({ error: 'Buku tidak ditemukan' });
    const { judul, penulis, tahun_terbit } = req.body;
    await buku.update({ judul, penulis, tahun_terbit });
    res.json(buku);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
app.delete('/api/buku/:id', async (req, res) => {
  try {
    const buku = await Buku.findByPk(req.params.id);
    if (!buku) return res.status(404).json({ error: 'Buku tidak ditemukan' });
    await buku.destroy();
    res.json({ message: 'Buku dihapus' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/health', (req, res) => res.json({ ok: true }));

async function start() {
  await syncDatabase();
  app.listen(PORT, () => {
    console.log(`Backend berjalan di http://localhost:${PORT}`);
  });
}

start();
