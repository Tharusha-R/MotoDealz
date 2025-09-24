import Vehicle from "../models/vehicle.js";
import fs from "fs";
import path from "path";

export const addVehicle = async(req, res) => {
  try {

    const {brand, model, year,  price, description, vehicleType} = req.body;

    const photos = req.files ? req.files.map(file => file.path.replace(/\\/g, "/")) : [];

    const vehicle = new Vehicle({
        user:  req.userId,
        brand,
        model,
        year,
        price,
        description,
        vehicleType,
        photos,
    });

    await vehicle.save();
    res.status(201).json({success: true, vehicle});
  } catch (error) {
    res.status(500).json({success: false, message: error.message});
  }
}


export const getVehicles = async (req, res) => {
   try {
    const vehicles = await Vehicle.find().sort({createdAt: -1});
    res.json({success: true, vehicles});
   } catch (error) {
    res.status(500).json({success: false, message:error.message});
   }
};


export const getVehicleById = async (req, res) => {
    try {
        const vehicle = await Vehicle.findById(req.params.id);
        if(!vehicle)
            return res.status(404).json({success: false, message: "vehicle not found"});
        res.json({success: true, vehicle});   
    } catch (error) {
        res.status(500).json({success: false, message: error.message});   
    }
};


// GET last 5 vehicles
export const getLastFiveVehicles = async (req, res) => {
  try {
    // Find vehicles, sort by createdAt descending, limit 5
    const vehicles = await Vehicle.find()
      .sort({ createdAt: -1 })  // newest first
      .limit(5);
  
    res.status(200).json({ success: true, vehicles });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};


// controllers/vehicleController.js

export const getUserVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json({ success: true, vehicles });
  } catch (error) {
    console.error("Error fetching user vehicles:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};




//vehicle update

// helper to delete a file (async)
const deleteFile = async (filepath) => {
  try {
    if (fs.existsSync(filepath)) {
      await fs.promises.unlink(filepath);
    }
  } catch (err) {
    console.error("Failed to delete file:", filepath, err);
  }
};

export const updateVehicle = async (req, res) => {
  try {
    const vehicleId = req.params.id;
    const userId = req.userId; // auth middleware should set this

    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) return res.status(404).json({ success: false, message: "Vehicle not found" });

    // Authorization: only owner can update
    if (vehicle.user.toString() !== userId.toString()) {
      return res.status(403).json({ success: false, message: "Not authorized to edit this vehicle" });
    }

    // Parse keep-list from client (client sends JSON string)
    let keepPhotos = [];
    if (typeof req.body.existingPhotos === "string") {
      try {
        keepPhotos = JSON.parse(req.body.existingPhotos);
        if (!Array.isArray(keepPhotos)) keepPhotos = [];
      } catch (e) {
        keepPhotos = [];
      }
    } else if (Array.isArray(req.body.existingPhotos)) {
      // in case client sent array via non-multipart or some clients
      keepPhotos = req.body.existingPhotos;
    }

    // Normalize keepPhotos entries to the format you store in DB
    // e.g., if DB stores "uploads/123.jpg" make sure keepPhotos match that format.
    // Remove files that are currently on vehicle.photos but not in keepPhotos
    const uploadsDir = path.join(process.cwd(), "uploads");
    const photosToRemove = (vehicle.photos || []).filter((p) => !keepPhotos.includes(p));

    // Save update fields (prefer client-provided values, fallback to existing)
    const { brand, model, year, price, description } = req.body;
    vehicle.brand = brand ?? vehicle.brand;
    vehicle.model = model ?? vehicle.model;
    vehicle.year = year ?? vehicle.year;
    vehicle.price = price ?? vehicle.price;
    vehicle.description = description ?? vehicle.description;

    // Add newly uploaded files (if any)
    const uploadedFiles = (req.files || []).map((f) => {
      // Save path consistent with how you serve files. Here we use 'uploads/<filename>'
      return `uploads/${f.filename}`;
    });

    // Combine keepPhotos + uploadedFiles
    const finalPhotos = [...keepPhotos, ...uploadedFiles];

    // Update vehicle.photos in-memory
    vehicle.photos = finalPhotos;

    // Save the updated document
    await vehicle.save();

    // After successful DB save, delete removed files from disk to avoid orphans.
    // Do deletion after save to avoid losing files if save fails.
    for (const filename of photosToRemove) {
      // If stored as 'uploads/<filename>' or similar:
      const filePath = path.join(process.cwd(), filename);
      // fallback: if vehicle.photos stored only filename, adjust accordingly
      await deleteFile(filePath);
    }

    return res.json({ success: true, vehicle });
  } catch (err) {
    console.error("Update vehicle error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};




// Delete Vehicle
export const deleteVehicle = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const vehicle = await Vehicle.findById(id);
    if (!vehicle) {
      return res.status(404).json({ success: false, message: "Vehicle not found" });
    }

    // Ensure user owns this vehicle
    if (vehicle.user.toString() !== userId.toString()) {
      return res.status(403).json({ success: false, message: "Not authorized to delete this vehicle" });
    }

    // Delete photos from disk (optional)
    if (vehicle.photos && vehicle.photos.length > 0) {
      vehicle.photos.forEach((photoPath) => {
        const filePath = path.join(process.cwd(), photoPath); // Adjust if path stored differently
        fs.unlink(filePath, (err) => {
          if (err) {
            console.warn("Failed to delete photo:", filePath, err.message);
          }
        });
      });
    }

    await vehicle.deleteOne();

    return res.json({ success: true, message: "Vehicle deleted successfully" });
  } catch (error) {
    console.error("Delete vehicle error:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};