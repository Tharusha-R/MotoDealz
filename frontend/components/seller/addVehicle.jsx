import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

function addVehicle() {
  const [formData, setFormData] = useState({
    vehicleType: "", 
    brand: "",
    model: "",
    year: "",
    price: "",
    description: "",
    photos: [],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

// 🟢 Handle multiple photo uploads with max 5 validation
const handlePhotoChange = (e) => {
  const files = Array.from(e.target.files);

  // Merge old + new
  const newPhotos = [...formData.photos, ...files];

  if (newPhotos.length > 5) {
    toast.error("You can upload a maximum of 5 photos.");
    return;
  }

  setFormData({ ...formData, photos: newPhotos });
};


  // 🟢 Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      if (key === "photos") {
        formData.photos.forEach((photo) => {
          data.append("photos", photo);
        });
      } else {
        data.append(key, formData[key]);
      }
    });

    try {
      const res = await axios.post("http://localhost:5000/api/vehicles", data, {
        headers: { "Content-Type": "multipart/form-data"},
         withCredentials: true, 
      });
       toast.success("Vehicle added successfully!");
      console.log(res.data);
    } catch (error) {
      console.error(error);
        toast.error("Error adding vehicle: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg p-6 rounded-xl mt-6">
      <h1 className="text-2xl font-bold mb-4 text-center">Add Vehicle</h1>

      <form onSubmit={handleSubmit} className="space-y-4">

                {/* Vehicle Type Dropdown */}
        <div>
          <label className="block font-semibold mb-1">Vehicle Type</label>
          <select
            name="vehicleType"
            value={formData.vehicleType}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
            required
          >
            <option value="">-- Select Vehicle Type --</option>
            <option value="Car">Car</option>
            <option value="Motorbike">Motorbike</option>
            <option value="Van">Van</option>
            <option value="Truck">Truck</option>
            <option value="Bus">Bus</option>
          </select>
        </div>

        {/* Brand */}
        <div>
          <label className="block font-semibold mb-1">Brand</label>
          <input
            type="text"
            name="brand"
            value={formData.brand}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
            required
          />
        </div>

        {/* Model */}
        <div>
          <label className="block font-semibold mb-1">Model</label>
          <input
            type="text"
            name="model"
            value={formData.model}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
            required
          />
        </div>

        {/* Year */}
        <div>
          <label className="block font-semibold mb-1">Year</label>
          <input
            type="number"
            name="year"
            value={formData.year}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
            required
          />
        </div>

        {/* Price */}
        <div>
          <label className="block font-semibold mb-1">Price ($)</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block font-semibold mb-1">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
            rows="3"
          />
        </div>

        {/* Photos */}
        <div>
          <label className="block font-semibold mb-2">Photos</label>
          <div className="my-4 ">
          <label className="bg-gray-200 border-1 border-gray-500 p-1 rounded-lg cursor-pointer ">
          Upload Photos
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handlePhotoChange}
            className="hidden"
          />
        </label>
        </div>
           {/* Preview */}
        {formData.photos.length > 0 && (
          <div className="flex gap-2 flex-wrap mt-2">
            {formData.photos.map((photo, idx) => (
              <div key={idx} className="relative">
                <img
                  src={URL.createObjectURL(photo)}
                  alt="preview"
                  className="w-24 h-24 object-cover rounded-lg border"
                />

              {/* Remove button */}
              <button
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      photos: prev.photos.filter((_, i) => i !== idx),
                    }))
                  }
                  className="absolute top-0 right-0 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center"
                >
                  ×
             </button>
            </div>
              ))}
            </div>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700"
        >
          Add Vehicle
        </button>
      </form>
    </div>
  );
}

export default addVehicle;
