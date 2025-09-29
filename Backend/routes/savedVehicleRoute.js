import express from "express";
import { addSavedVehicle, removeSavedVehicle, getMySavedVehicles } from "../controller/savedVehicleContoller.js";
import {authUserAndId} from "../middleware/authUserMiddleware.js";

const router = express.Router();

router.post("/", authUserAndId, addSavedVehicle);         // POST /api/saved
router.delete("/:vehicleId", authUserAndId, removeSavedVehicle); // DELETE /api/saved/:vehicleId
router.get("/my", authUserAndId, getMySavedVehicles);     // GET /api/saved/my

export default router;
