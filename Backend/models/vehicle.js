import { Schema, model} from 'mongoose';

const vehicleSchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    brand: {type: String, required:true},
    model: {type: String, required:true},
    year: {type: Number, required:true},
    price: {type: Number, required:true},
    description: {type: String},
    vehicleType: {
      type: String,
      required: true,
      enum: ["Car", "Motorbike", "Van", "Truck", "Bus"], // ✅ only allowed types
    },
    photos: [{type: String}],
},
{timestamps: true}
);

const Vehicle = model("Vehicle", vehicleSchema);
export default Vehicle;