import { useState, useEffect } from "react";
import axios from "axios";
import VehicleCard from "../vehicleCard";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const SavedVehicles = () => {
  const [saved, setSaved] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSaved = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/saved/my", { withCredentials: true });
        if (res.data.success) setSaved(res.data.vehicles);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load saved vehicles");
      }
    };

    fetchSaved();
  }, []);

  const handleRemoveSaved = async (vehicleId) => {
    try {
      await axios.delete(`http://localhost:5000/api/saved/${vehicleId}`, { withCredentials: true });
      setSaved(prev => prev.filter(v => v._id !== vehicleId));
      toast.success("Removed from saved");
    } catch (err) {
      console.error(err);
      toast.error("Failed to remove vehicle");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Saved Vehicles</h2>
      <div className="flex gap-4 flex-wrap">
        {saved.length === 0 ? (
          <p>No saved vehicles found</p>
        ) : (
          saved.map(v => (
            <VehicleCard
              key={v._id}
              vehicle={v}
              onClick={() => navigate(`/vehicle/${v._id}`)}
              isBuyer={true}
              isSaved={true}
              onToggleSave={() => handleRemoveSaved(v._id)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default SavedVehicles;
