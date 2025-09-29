// models/SavedVehicle.js
import { Schema, model } from "mongoose";

const savedVehicleSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    vehicle: { type: Schema.Types.ObjectId, ref: "Vehicle", required: true },
  },
  { timestamps: true }
);

// prevent duplicates per user+vehicle
savedVehicleSchema.index({ user: 1, vehicle: 1 }, { unique: true });

export default model("SavedVehicle", savedVehicleSchema);
