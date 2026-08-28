const { Sequelize } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '..', 'data', 'buku.db'),
  logging: false,
});

// Inisialisasi model
const Buku = require('./models/Buku')(sequelize, Sequelize.DataTypes);

async function syncDatabase() {
  // Pakai sync() biasa saja (membuat tabel yang belum ada) — aman untuk SQLite
  await sequelize.sync();
  console.log('Database tersinkron. File: ' + path.join(__dirname, '..', 'data', 'buku.db'));
}

module.exports = { sequelize, Buku, syncDatabase };

// Jalankan langsung bila file ini dipanggil sebagai script
if (require.main === module) {
  require('fs').mkdirSync(path.join(__dirname, '..', 'data'), { recursive: true });
  syncDatabase()
    .then(() => process.exit(0))
    .catch((err) => { console.error(err); process.exit(1); });
}
