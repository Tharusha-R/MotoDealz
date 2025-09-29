// src/pages/AllVehicles.jsx
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import VehicleCard from "../components/vehicleCard";
import toast from "react-hot-toast";

const AllVehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [userRole, setUserRole] = useState(null); 
  const [savedIds, setSavedIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Helper function to check login status
  const checkLoggedIn = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/auth/me", { withCredentials: true });
      return res.data?.success;
    } catch {
      return false;
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1) Fetch all vehicles (always)
        const vRes = await axios.get("http://localhost:5000/api/vehicles/get");
        if (vRes.data?.success) setVehicles(vRes.data.vehicles);
      } catch (err) {
        console.error("Failed to fetch vehicles:", err);
        toast.error("Failed to load vehicles");
        setLoading(false);
        return; 
      }

      // 2) Fetch user info separately
      try {
        const uRes = await axios.get("http://localhost:5000/api/auth/me", { withCredentials: true });
        if (uRes.data?.success) {
          const role = (uRes.data.user?.role || "").toString().toLowerCase();
          setUserRole(role); // e.g. 'buyer'

          // 3) If buyer, fetch saved vehicles
          if (role === "buyer") {
            try {
              const sRes = await axios.get("http://localhost:5000/api/saved/my", { withCredentials: true });
              if (sRes.data?.success) {
                setSavedIds(new Set(sRes.data.vehicles.map((v) => v._id)));
              }
            } catch (sErr) {
              console.error("Failed to fetch saved vehicles:", sErr);
              toast.error("Failed to load saved vehicles");
            }
          }
        } else {
          setUserRole(null);
        }
      } catch (uErr) {
        if (uErr.response?.status === 401 || uErr.response?.status === 403) {
          setUserRole(null);
        } else {
          console.error("Error fetching user info:", uErr);
          toast.error("Failed to fetch user info");
          setUserRole(null);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleToggleSave = async (vehicle) => {
    // If not logged in, redirect to login
    if (!userRole) {
      toast.error("Please log in to save vehicles");
      navigate("/login");
      return;
    }

    // Only buyers can save
    if (userRole !== "buyer") {
      toast.error("Only buyers can save vehicles");
      return;
    }

    try {
      if (savedIds.has(vehicle._id)) {
        await axios.delete(`http://localhost:5000/api/saved/${vehicle._id}`, { withCredentials: true });
        setSavedIds((prev) => {
          const n = new Set(prev);
          n.delete(vehicle._id);
          return n;
        });
        toast.success("Removed from saved");
      } else {
        await axios.post(
          "http://localhost:5000/api/saved",
          { vehicleId: vehicle._id },
          { withCredentials: true }
        );
        setSavedIds((prev) => {
          const n = new Set(prev);
          n.add(vehicle._id);
          return n;
        });
        toast.success("Saved");
      }
    } catch (err) {
      console.error("Toggle save error:", err);
      if (err.response?.status === 401 || err.response?.status === 403) {
        setUserRole(null);
        toast.error("Please log in again to save vehicles");
        navigate("/login");
      } else {
        toast.error(err.response?.data?.message || "Action failed");
      }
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
              onClick={async () => {
                const loggedIn = await checkLoggedIn();
                if (loggedIn) {
                  navigate(`/vehicle/${v._id}`);
                } else {
                  toast.error("Please log in to view vehicle details");
                  navigate("/login");
                }
              }}
              isBuyer={userRole === "buyer"}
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
