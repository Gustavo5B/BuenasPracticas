import { pool } from "../config/db.js";

export const getProductos = async (req, res) => {
  try {
    // MySQL devuelve [filas, campos], usamos desestructuración
    const [rows] = await pool.query("SELECT * FROM productos");
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al obtener productos" });
  }
};

export const addProducto = async (req, res) => {
  const { nombre, descripcion, precio, stock } = req.body;

  if (!nombre || precio == null) {
    return res.status(400).json({ message: "Nombre y precio son obligatorios" });
  }

  try {
    const query = "INSERT INTO productos (nombre, descripcion, precio, stock) VALUES (?, ?, ?, ?)";
    const values = [nombre, descripcion || "", precio, stock || 0];
    
    const [result] = await pool.query(query, values);

    res.status(201).json({ 
      message: "Producto agregado ✅", 
      id: result.insertId // MySQL usa insertId para el ID autoincremental
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al agregar producto" });
  }
};

export const getProductoById = async (req, res) => {
  const { id } = req.params;
  
  try {
    const [rows] = await pool.query('SELECT * FROM productos WHERE id = ?', [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ 
        error: `No existe ID ${id} en la base de datos`
      });
    }
    
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};