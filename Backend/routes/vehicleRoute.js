import express from "express";
import { addVehicle, getVehicles, getVehicleById, getLastFiveVehicles, getUserVehicles,updateVehicle, deleteVehicle } from "../controller/vehicleController.js";
import authUserMiddleware from "../middleware/authUserMiddleware.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();


// Routes
router.post("/", authUserMiddleware, (req, res) => {
  upload.array("photos", 5)(req, res, async (err) => {
    if (err && err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        success: false,
        message: "File size too large. Max 5 MB per file.",
      });
    }
    // any other errors can be handled inside addVehicle
    await addVehicle(req, res);
  });
});
router.get("/get", getVehicles);
router.get("/get/:id", getVehicleById);
router.get("/lastfive", getLastFiveVehicles);
router.get("/my-vehicles", authUserMiddleware, getUserVehicles);



router.put("/update/:id", authUserMiddleware, (req, res) => {
  upload.array("photos", 5)(req, res, async (err) => {
    if (err && err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        success: false,
        message: "File size too large. Max 5 MB per file.",
      });
    }
    // other errors will be handled inside updateVehicle
    await updateVehicle(req, res);
  });
});
router.delete("/delete/:id", authUserMiddleware, deleteVehicle);


export default router;
