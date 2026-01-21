import express from "express";
import dotenv from "dotenv";
import cors from "cors"; // ✅ Importamos CORS
import cookieParser from "cookie-parser";
import { pool } from "./config/db.js"; // Importar el pool para iniciar la conexión
import productosRoutes from "./routes/productos.routes.js";
import authRoutes from "./routes/auth.routes.js";
import cryptoRoutes from "./routes/crypto.routes.js";
import validationRoutes from "./routes/validation.routes.js";

dotenv.config();
const app = express();

app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true 
}));
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/productos", productosRoutes);
app.use("/api/crypto", cryptoRoutes);
app.use("/api/validation", validationRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
