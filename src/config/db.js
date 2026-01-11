import sql from "mssql";

const config = {
  user: "sa",
  password: "T1c#102A",
  server: "127.0.0.1", // o la IP de tu servidor
  database: "demo_productos",
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

export const pool = new sql.ConnectionPool(config);

pool.connect().then(() => {
  console.log('Conectado a SQL Server');
}).catch(err => {
  console.error('Error:', err);
});
