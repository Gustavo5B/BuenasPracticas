import { Router } from "express";
import { plainText, md5Hash, bcryptHash } from "../controllers/crypto.controller.js";

const router = Router();

router.post("/plain", plainText);
router.post("/md5", md5Hash);
router.post("/bcrypt", bcryptHash);

export default router;