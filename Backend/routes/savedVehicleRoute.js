import express from "express";
import { addSavedVehicle, removeSavedVehicle, getMySavedVehicles } from "../controller/savedVehicleContoller.js";
import authUserMiddleware from "../middleware/authUserMiddleware.js";

const router = express.Router();

router.post("/", authUserMiddleware, addSavedVehicle);         // POST /api/saved
router.delete("/:vehicleId", authUserMiddleware, removeSavedVehicle); // DELETE /api/saved/:vehicleId
router.get("/my", authUserMiddleware, getMySavedVehicles);     // GET /api/saved/my

export default router;
