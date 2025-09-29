// src/pages/AllVehicles.jsx
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import VehicleCard from "../components/vehicleCard";
import toast from "react-hot-toast";

const AllVehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [userRole, setUserRole] = useState(null); // null until loaded
  const [savedIds, setSavedIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1️⃣ Fetch all vehicles
        const vRes = await axios.get("http://localhost:5000/api/vehicles/get");
        if (vRes.data.success) setVehicles(vRes.data.vehicles);

        // 2️⃣ Fetch current user info
        const uRes = await axios.get("http://localhost:5000/api/auth/me", { withCredentials: true });
        if (uRes.data.success) {
          setUserRole(uRes.data.user.role);
         

          // 3️⃣ If buyer, fetch saved vehicles
          if (uRes.data.user.role === "Buyer") {
            const sRes = await axios.get("http://localhost:5000/api/saved/my", { withCredentials: true });
            if (sRes.data.success) {
              const ids = new Set(sRes.data.vehicles.map((v) => v._id));
              setSavedIds(ids);
            }
          }
        }
      } catch (err) {
        console.error(err);
        toast.error("Failed to load vehicles or user info");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleToggleSave = async (vehicle) => {
    if (userRole !== "Buyer") {
      toast.error("Only buyers can save vehicles");
      return;
    }

    try {
      if (savedIds.has(vehicle._id)) {
        // Unsave
        await axios.delete(`http://localhost:5000/api/saved/${vehicle._id}`, { withCredentials: true });
        setSavedIds((prev) => {
          const n = new Set(prev);
          n.delete(vehicle._id);
          return n;
        });
        toast.success("Removed from saved");
      } else {
        // Save
        await axios.post(
          "http://localhost:5000/api/saved",
          { vehicleId: vehicle._id },
          { withCredentials: true }
        );
        setSavedIds((prev) => new Set(prev).add(vehicle._id));
        toast.success("Saved");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Action failed");
    }
  };

  if (loading) return <p className="text-center mt-20">Loading...</p>;

  return (
    <div className="flex flex-wrap px-6 md:px-22 py-4 mt-30 gap-4">
      <div className="flex flex-wrap max-sm:justify-center gap-8 mt-8 min-h-[300px]">
        {vehicles.length === 0 ? (
          <p className="font-medium text-lg text-center w-full">No Vehicle found</p>
        ) : (
          vehicles.map((v) => (
            <VehicleCard
              key={v._id}
              vehicle={v}
              onClick={() => navigate(`/vehicle/${v._id}`)}
              isBuyer={userRole === "Buyer"}
              isSaved={savedIds.has(v._id)}
              onToggleSave={handleToggleSave}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default AllVehicles;
