import { Router } from "express";
import { getProductos, addProducto, getProductoById } from "../controllers/productos.controller.js";

const router = Router();

router.get("/", getProductos);
router.get("/:id", getProductoById);
router.post("/", addProducto);

export default router;
