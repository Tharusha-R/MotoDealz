import express from "express";
import { addVehicle, getVehicles, getVehicleById, getLastFiveVehicles, getUserVehicles,updateVehicle, deleteVehicle } from "../controller/vehicleController.js";
import authUserMiddleware from "../middleware/authUserMiddleware.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();


// Routes
router.post("/",authUserMiddleware, upload.array("photos", 5), addVehicle);
router.get("/get", getVehicles);
router.get("/get/:id", getVehicleById);
router.get("/lastfive", getLastFiveVehicles);
router.get("/my-vehicles", authUserMiddleware, getUserVehicles);


router.put("/update/:id", authUserMiddleware, upload.array("photos", 5), updateVehicle);
router.delete("/delete/:id", authUserMiddleware, deleteVehicle);


export default router;
