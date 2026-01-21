import { Router } from "express";

import { login, loginSafe } from "../controllers/auth.controller.js"; 

const router = Router();

router.post("/login", login);

router.post("/login-safe", loginSafe);

export default router;
