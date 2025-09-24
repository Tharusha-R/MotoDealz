// src/pages/EditVehicle.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast"; 

const EditVehicle = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [vehicle, setVehicle] = useState({
    brand: "",
    model: "",
    year: "",
    price: "",
    description: "",
  });
  const [existingPhotos, setExistingPhotos] = useState([]);
  const [newPhotos, setNewPhotos] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchVehicle = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/vehicles/get/${id}`, {
          withCredentials: true,
        });
        if (res.data.success) {
          const V = res.data.vehicle;
          setVehicle({
            brand: V.brand || "",
            model: V.model || "",
            year: V.year || "",
            price: V.price || "",
            description: V.description || "",
          });
          setExistingPhotos(V.photos || []);
        } else {
          toast.error("Failed to load vehicle details");
        }
      } catch (err) {
        console.error("Failed to fetch vehicle:", err);
        toast.error("Error loading vehicle");
      } finally {
        setLoading(false);
      }
    };

    fetchVehicle();
  }, [id]);

  const handleChange = (e) => {
    setVehicle((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFiles = (e) => {
    setNewPhotos(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("brand", vehicle.brand);
      formData.append("model", vehicle.model);
      formData.append("year", vehicle.year);
      formData.append("price", vehicle.price);
      formData.append("description", vehicle.description);
      formData.append("existingPhotos", JSON.stringify(existingPhotos));
      newPhotos.forEach((file) => formData.append("photos", file));

      const res = await axios.put(
        `http://localhost:5000/api/vehicles/update/${id}`,
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      if (res.data.success) {
        toast.success("Vehicle updated successfully ✅");
        setTimeout(() => navigate(`/vehicle/${id}`), 1500); // delay to show toast
      } else {
        toast.error("Update failed ❌");
      }
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Update failed: " + (err.response?.data?.message || err.message));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto p-6 mt-30 border-2 ">
      <Toaster position="top-right" reverseOrder={false} /> {/* ✅ Toast container */}

      <h2 className="text-2xl font-bold mb-4">Edit Vehicle</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
         <div>
          <label className="block font-medium">Brand</label>
          <input
            name="brand"
            value={vehicle.brand}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block font-medium">Model</label>
          <input
            name="model"
            value={vehicle.model}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block font-medium">Year</label>
            <input
              name="year"
              value={vehicle.year}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              type="number"
              required
            />
          </div>

          <div className="flex-1">
            <label className="block font-medium">Price</label>
            <input
              name="price"
              value={vehicle.price}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              type="number"
              required
            />
          </div>
        </div>

        <div>
          <label className="block font-medium">Description</label>
          <textarea
            name="description"
            value={vehicle.description}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            rows={4}
          />
        </div>

        <div>
          <label className="block font-medium mb-2">Existing Photos</label>
          <div className="flex gap-3">
            {existingPhotos.length === 0 && <span>No photos</span>}
            {existingPhotos.map((p, idx) => (
              <div key={idx} className="relative">
                <img
                  src={`http://localhost:5000/${p}`}
                  alt={`photo-${idx}`}
                  className="h-24 w-32 object-cover rounded"
                />
                {/* optionally add remove button that removes from existingPhotos */}
                <button
                  type="button"
                  onClick={() =>
                    setExistingPhotos((prev) => prev.filter((x) => x !== p))
                  }
                  className="absolute top-0 right-0 bg-red-600 text-white rounded-full w-6 h-6"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        <div >
          <label className="block font-medium mb-4">Add New Photos</label>
          <label className="bg-gray-200 border-1 border-gray-500 p-1 rounded-lg cursor-pointer  ">
            Upload Photos
          <input 
            type="file" 
            multiple 
            accept="image/*" 
            onChange={handleFiles} 
            className="hidden"/>

          </label>
          {newPhotos.length > 0 && (
            <div className="mt-2 flex gap-2">
              {newPhotos.map((f, i) => (
                <img
                  key={i}
                  src={URL.createObjectURL(f)}
                  alt="preview"
                  className="w-30 h-30 object-cover rounded-lg border "
                />
              ))}
            </div>
          )}
          
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={submitting}
            className="bg-green-600 text-white px-6 py-2 rounded"
          >
            {submitting ? "Updating..." : "Update Vehicle"}
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="bg-gray-300 px-4 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditVehicle;
