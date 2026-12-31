require('dotenv').config();
const { Sequelize } = require('sequelize');
const mysql2 = require('mysql2');

// Cek status SSL dari Environment Variables
const sslEnabled = process.env.DB_SSL === 'true';

// Default rejectUnauthorized diset false agar sertifikat Aiven MySQL tidak ditolak Vercel
const rejectUnauthorized = process.env.DB_SSL_REJECT_UNAUTHORIZED === 'true';

const sequelize = new Sequelize(
  process.env.DB_NAME || 'db_pt_gibran',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || 'rootpassword',
  {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    dialect: 'mysql',
    dialectModule: mysql2, // Inject manual agar tidak dibuang saat build Serverless Vercel
    logging: false,
    dialectOptions: {
      multipleStatements: false,
      ...(sslEnabled
        ? {
            ssl: {
              require: true,
              rejectUnauthorized: rejectUnauthorized, 
            },
          }
        : {}),
    },
    define: {
      timestamps: true,
      underscored: false,
    },
  }
);

module.exports = sequelize;