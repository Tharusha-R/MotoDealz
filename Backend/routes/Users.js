import express from "express";
import { addUser } from "../controller/userController.js";

const router = express.Router();

router.post("/", addUser);


export default router;