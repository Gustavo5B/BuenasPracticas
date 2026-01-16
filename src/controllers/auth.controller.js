import { pool } from "../config/db.js";

export const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    // En MySQL usamos el sistema de arreglos [rows] y el parámetro '?'
    const [rows] = await pool.query('SELECT * FROM usuarios WHERE username = ?', [username]);

    if (rows.length === 0) {
      return res.status(401).json({ message: "Usuario no existe" });
    }

    const user = rows[0];

    // Comparación simple de contraseña (texto plano)
    if (user.password !== password) {
      return res.status(401).json({ message: "Contraseña incorrecta" });
    }

    // Token simple en base64 (tal como lo tenías)
    const token = Buffer.from(`${user.id}:${user.username}`).toString('base64');

    res.json({ token, username: user.username });
  } catch (error) {
    // Enviamos el mensaje de error directamente
    res.status(500).json({ message: error.message });
  }
};