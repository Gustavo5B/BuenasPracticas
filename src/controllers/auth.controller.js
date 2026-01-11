import { pool } from "../config/db.js";
import sql from "mssql";

export const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    const result = await pool.request()
      .input('username', sql.NVarChar, username)
      .query('SELECT * FROM usuarios WHERE username = @username');

    if (result.recordset.length === 0) {
      return res.status(401).json({ message: "Usuario no existe" });
    }

    const user = result.recordset[0];

    // VULNERABLE: contraseña en texto plano
    if (user.password !== password) {
      return res.status(401).json({ message: "Contraseña incorrecta" });
    }

    // VULNERABLE: token simple sin firma
    const token = Buffer.from(`${user.id}:${user.username}`).toString('base64');

    res.json({ token, username: user.username });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};