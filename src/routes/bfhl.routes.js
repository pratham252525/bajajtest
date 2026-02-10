import express from "express";
import { healthCheck, bfhlHandler } from "../controllers/bfhl.controller.js";

const router = express.Router();

router.get("/health", healthCheck);
router.post("/bfhl", bfhlHandler);

export default router;