import express from "express";
import { saveValidation, searchValidation } from "../controllers/validation.controller.js";

const router = express.Router();

// Guardar datos de validación
router.post("/save", saveValidation);

// Buscar datos de validación
router.get("/search/:username", searchValidation);

export default router;
