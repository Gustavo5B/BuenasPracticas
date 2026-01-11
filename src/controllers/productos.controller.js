import { pool } from "../config/db.js";
import sql from "mssql";

export const getProductos = async (req, res) => {
  try {
    const result = await pool.request().query("SELECT * FROM productos");
    res.json(result.recordset);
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
    const result = await pool.request()
      .input('nombre', sql.NVarChar, nombre)
      .input('descripcion', sql.NVarChar, descripcion || "")
      .input('precio', sql.Decimal(10, 2), precio)
      .input('stock', sql.Int, stock || 0)
      .query("INSERT INTO productos (nombre, descripcion, precio, stock) VALUES (@nombre, @descripcion, @precio, @stock); SELECT SCOPE_IDENTITY() AS id");

    res.status(201).json({ message: "Producto agregado ✅", id: result.recordset[0].id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al agregar producto" });
  }
};

export const getProductoById = async (req, res) => {
  const { id } = req.params;
  
  try {
    const result = await pool.request()
      .input('id', sql.Int, id)
      .query('SELECT * FROM productos WHERE id = @id');
    
    if (result.recordset.length === 0) {
      // ❌ VULNERABLE
      return res.status(404).json({ 
        error: `No existe ID ${id} en tabla 'productos'`,
        database: "demo_productos",
        query: `SELECT * FROM productos WHERE id = ${id}`
      });
    }
    
    res.json(result.recordset[0]);
  } catch (error) {
    // ❌ VULNERABLE
    res.status(500).json({ 
      error: error.message,
      stack: error.stack
    });
  }
};