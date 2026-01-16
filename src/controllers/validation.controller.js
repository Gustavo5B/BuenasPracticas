import { pool } from "../config/db.js";
import { sanitizeInput, stripDangerousChars } from "../utils/sanitizer.js";

// Guardar datos de validación en la BD
export const saveValidation = async (req, res) => {
  let { username, data, method } = req.body;

  try {
    if (!username || !data) return res.status(400).json({ message: "Campos requeridos" });

    let query, result;
    let finalUsername = username; 
    let finalData = data;

    if (method === 'vulnerable') {
      // ❌ MODO VULNERABLE: Ejecución directa (Causa el error 500 con comillas)
      
      query = `INSERT INTO validation_data (username, data) VALUES ('${finalUsername}', '${finalData}')`;
      const conn = await pool.getConnection();
      const [dbResult] = await conn.query(query);
      result = { insertId: dbResult.insertId };
      conn.release();
    } else {
      // ✅ MODO SEGURO: Descomenta las 3 líneas de abajo en clase y listo
      finalUsername = sanitizeInput(username);
      finalData = sanitizeInput(data); 
      query = "INSERT INTO validation_data (username, data) VALUES (?, ?)";
      [result] = await pool.query(query, [finalUsername, finalData]);
      
      
      // Mensaje simple mientras está comentado
      //throw new Error("FUNCIONALIDAD NO IMPLEMENTADA"); 
    }

    res.status(201).json({ 
    message: `Datos guardados (${method === 'vulnerable' ? '⚠️ MODO VULNERABLE' : '✅ MODO SEGURO'})`,      
      id: result.insertId,
      originalUsername: username,
      sanitizedUsername: finalUsername 
    });
  } catch (error) {
    // Aquí verás el error de SQL en modo vulnerable o el de "No implementada" en modo seguro
    res.status(500).json({ message: "⚠️ Info: " + error.message });
  }
};

// Buscar datos de validación en la BD
export const searchValidation = async (req, res) => {
  const { username } = req.params;
  const { method } = req.query;

  try {
    if (!username) {
      return res.status(400).json({ 
        message: "El nombre de usuario es requerido",
        code: "MISSING_USERNAME"
      });
    }

    const sanitizedUsername = sanitizeInput(username);
    let query, rows;

    if (method === 'vulnerable') {
      // ❌ VULNERABLE: Concatena directamente (pero búsqueda limpia)
      query = `SELECT * FROM validation_data WHERE username = '${sanitizedUsername}' ORDER BY created_at DESC`;
      console.log('⚠️ VULNERABLE Query:', query);
      const conn = await pool.getConnection();
      [rows] = await conn.query(query);
      conn.release();
    } else {
      // ✅ SEGURO: Usa parámetros (Prepared Statements)
      query = "SELECT * FROM validation_data WHERE username = ? ORDER BY created_at DESC";
      [rows] = await pool.query(query, [sanitizedUsername]);
    }

    if (rows.length === 0) {
      return res.status(404).json({ 
        message: "No hay datos guardados para este usuario",
        code: "NO_DATA",
        data: [],
        method: method
      });
    }

    res.json({ 
      message: `Datos encontrados (${method === 'vulnerable' ? '⚠️ VULNERABLE' : '✅ SEGURO'})`,
      code: "SUCCESS",
      data: rows,
      count: rows.length,
      method: method
    });
  } catch (error) {
    console.error("Error al buscar:", error.message);
    res.status(500).json({ 
      message: "Error al buscar los datos: " + error.message,
      code: "SEARCH_ERROR"
    });
  }
};


