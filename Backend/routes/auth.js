import express from "express";
import { login, refreshToken, logout } from '../controller/authController.js';
import { authUser } from '../middleware/authMiddleware.js';
import authUserMiddleware from "../middleware/authUserMiddleware.js";

const router = express.Router();

router.post("/", login);
router.post("/refresh", refreshToken);
router.post("/logout", logout);   

router.get("/profile", authUser);

router.get("/me", authUserMiddleware, (req, res) => {
  const { _id, name, email, role } = req.user;
  res.json({ success: true, user: { _id, name, email, role } });
});
  



export default router;