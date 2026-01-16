// import sql from "mssql";

// const config = {
//   user: "sa",
//   password: "T1c#102A",
//   server: "127.0.0.1", // o la IP de tu servidor
//   database: "demo_productos",
//   options: {
//     encrypt: false,
//     trustServerCertificate: true
//   }
// };

// export const pool = new sql.ConnectionPool(config);

// pool.connect().then(() => {
//   console.log('Conectado a SQL Server');
// }).catch(err => {
//   console.error('Error:', err);
// });

import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const config = {
  host: "localhost",      // Según tu conexión
  user: "root",           // Según tu conexión
  password: "",           // según tu contraseña
  database: "demo_productos",
  port: 3306,             // Según tu conexión
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

export const pool = mysql.createPool(config);

// Verificación en consola
pool.getConnection()
  .then(conn => {
    console.log('✅ Conexión exitosa a MySQL (SQLyog) sin contraseña');
    conn.release();
  })
  .catch(err => {
    console.error('❌ Error: Asegúrate de que SQLyog esté abierto y el servicio MySQL activo.', err);
  });