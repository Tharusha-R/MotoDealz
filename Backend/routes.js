import express from "express";
import userRoutes from "./routes/Users.js";
import authRoutes from "./routes/auth.js";
import vehicleRoutes from "./routes/vehicleRoute.js";
import savedRoutes from "./routes/savedVehicleRoute.js"

const router = express.Router();

router.use("/users",userRoutes);
router.use("/auth",authRoutes);
router.use("/vehicles",vehicleRoutes);
router.use("/saved", savedRoutes);

export default router;