import Vehicle from "../models/vehicle.js";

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