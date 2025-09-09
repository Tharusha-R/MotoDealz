import express from "express";
import multer from "multer";
import { addVehicle, getVehicles, getVehicleById, getLastFiveVehicles } from "../controller/vehicleController.js";
import authUserMiddleware from "../middleware/authUserMiddleware.js";

const router = express.Router();

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // <-- make sure this folder exists
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "_" + file.originalname);
  },
});

const upload = multer({ storage });

// Routes
router.post("/",authUserMiddleware, upload.array("photos", 5), addVehicle);
router.get("/get", getVehicles);
router.get("/get/:id", getVehicleById);
router.get("/lastfive", getLastFiveVehicles);


export default router;
