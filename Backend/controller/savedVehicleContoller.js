// controller/savedController.js
import SavedVehicle from "../models/savedVehicle.js";
import Vehicle from "../models/vehicle.js";

/**
 * POST /api/saved
 * body: { vehicleId }
 * saves the vehicle for the logged-in user
 */
export const addSavedVehicle = async (req, res) => {
  try {
    const userId = req.userId;
    const { vehicleId } = req.body;

    // optionally validate vehicle exists
    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) return res.status(404).json({ success: false, message: "Vehicle not found" });

    try {
      const saved = await SavedVehicle.create({ user: userId, vehicle: vehicleId });
      return res.status(201).json({ success: true, saved });
    } catch (err) {
      // duplicate key handled gracefully
      if (err.code === 11000) {
        return res.status(200).json({ success: true, message: "Already saved" });
      }
      throw err;
    }
  } catch (err) {
    console.error("addSavedVehicle:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * DELETE /api/saved/:vehicleId
 * remove saved vehicle for user
 */
export const removeSavedVehicle = async (req, res) => {
  try {
    const userId = req.userId;
    const { vehicleId } = req.params;

    const removed = await SavedVehicle.findOneAndDelete({ user: userId, vehicle: vehicleId });
    if (!removed) return res.status(404).json({ success: false, message: "Not found" });
    return res.json({ success: true, message: "Removed" });
  } catch (err) {
    console.error("removeSavedVehicle:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * GET /api/saved/my
 * returns array of saved vehicles (populated)
 */
export const getMySavedVehicles = async (req, res) => {
  try {
    const userId = req.userId;
    const list = await SavedVehicle.find({ user: userId }).populate({
      path: "vehicle",
      model: "Vehicle",
      // optionally select only fields you need:
      select: "brand model price photos year",
    });

    // return vehicles array (flatten)
    const vehicles = list.map((item) => item.vehicle).filter(Boolean);
    return res.json({ success: true, vehicles });
  } catch (err) {
    console.error("getMySavedVehicles:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};
