import { pool } from "../config/db.js";

export const login = async (req, res) => {
  const { username, password } = req.body;
  try {
    const [rows] = await pool.query(
      'SELECT * FROM usuarios WHERE username = ? AND password = ?', 
      [username, password]
    );
    if (rows.length === 0) return res.status(401).json({ message: "Credenciales inválidas" });
    
    const user = rows[0];
    const token = Buffer.from(`${user.id}:${user.username}`).toString('base64');
    res.json({ token, username: user.username });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const loginSafe = async (req, res) => {
  const { username, password } = req.body;
  console.log("Intentando login seguro para:", username);

  try {
    const [rows] = await pool.query(
      'SELECT * FROM usuarios WHERE username = ?', 
      [username]
    );

    if (rows.length === 0) {
      console.log("Usuario no encontrado en la BD");
      return res.status(401).json({ message: "Usuario no existe" });
    }

    const [auth] = await pool.query(
      'SELECT (PASSWORD = SHA2(?, 256)) as esValido FROM usuarios WHERE username = ?',
      [password, username]
    );

    if (auth[0].esValido === 0) {
      console.log("La clave 'hola' no coincide con el hash de la BD");
      return res.status(401).json({ message: "Contraseña incorrecta (Hash no coincide)" });
    }

    const user = rows[0];

    const token = Buffer.from(`${user.id}:${user.username}`).toString('base64');

    res.cookie('token', token, {
      httpOnly: true, // Protege contra XSS (JavaScript no lo puede leer)
      secure: false,   // Solo viaja por HTTPS
      sameSite: 'lax',
      maxAge: 10000
    }).json({ 
      username: user.username,
      token: null,
      mensaje: "Cookie enviada de forma segura" 
    });
    

  } catch (error) {
    console.error("Error en el servidor:", error);
    res.status(500).json({ message: error.message });
  }
};
