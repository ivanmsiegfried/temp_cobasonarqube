const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Buku = sequelize.define(
    'Buku',
    {
      judul: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      penulis: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      tahun_terbit: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: 'buku',
      underscored: true,
    }
  );
  return Buku;
};
