import express from "express";
import { login, refreshToken, logout } from '../controller/authController.js';
import { authUser } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post("/", login);
router.post("/refresh", refreshToken);
router.post("/logout", logout);   

router.get("/profile", authUser);
  



export default router;