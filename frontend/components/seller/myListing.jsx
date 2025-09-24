import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

const MyListings = () => {
  const [vehicles, setVehicles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserVehicles = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/vehicles/my-vehicles", {
          withCredentials: true,
        });
        if (res.data.success) {
          setVehicles(res.data.vehicles);
        }
      } catch (error) {
        console.error("Error fetching user vehicles", error);
      }
    };

    fetchUserVehicles();
  }, []);



  const handleDelete = (e, id) => {
    e.stopPropagation();

    // open confirm toast
    toast(
      (t) => (
        <div className="max-w-xs">
          <div className="mb-3 font-medium">Are you sure you want to delete this vehicle?</div>
          <div className="flex gap-2 justify-end">
            <button
              onClick={() => {
                toast.dismiss(t.id); // close the confirm toast
              }}
              className="px-4 py-2 rounded bg-gray-200"
            >
              No
            </button>

            <button
              onClick={async () => {
                // Show a loading toast id so we can update it later
                toast.dismiss(t.id);
                const loadingToastId = toast.loading("Deleting...");

                try {
                  await axios.delete(`http://localhost:5000/api/vehicles/delete/${id}`, {
                    withCredentials: true,
                  });

                  // remove from local state (so UI updates instantly)
                  setVehicles((prev) => prev.filter((v) => v._id !== id));

                  toast.dismiss(loadingToastId);
                  toast.success("Vehicle deleted");
                } catch (err) {
                  console.error("Delete failed", err);
                  toast.dismiss(loadingToastId);
                  const msg = err.response?.data?.message || "Delete failed";
                  toast.error(msg);
                }
              }}
              className="px-4 py-2 rounded bg-red-600 text-white"
            >
              Yes
            </button>
          </div>
        </div>
      ),
      {
        duration: Infinity, // stays until user chooses
        position: "top-center",
        // optional styling
        style: { padding: "16px", minWidth: "260px" },
      }
    );
  };


  return (
    <div className="flex flex-col px-6 md:px-22 py-4 gap-4">
       <Toaster position="top-right" />
      <h2 className="text-2xl font-bold mb-6">My Vehicle Listings</h2>

      <div className="flex flex-wrap justify-start items-start gap-8 mt-12 min-h-[300px]">
        {vehicles.length === 0 ? (
          <p className="font-medium text-lg text-center">
            You haven’t listed any vehicles yet.
          </p>
        ) : (
          vehicles.map((V) => (
            <div
              key={V._id}
              className="flex flex-col justify-between p-3 bg-gray-500 rounded-2xl 
                         hover:-translate-y-1 hover:shadow-lg transition duration-300 
                         cursor-pointer w-full sm:w-64"
            >
              <img
                src={
                  V.photos?.length > 0
                    ? `http://localhost:5000/${V.photos[0]}`
                    : "/placeholder.jpg"
                }
                alt={V.model || "Vehicle"}
                className="rounded-lg h-52 w-full object-cover"
              />
              <h3 className="mt-2 text-white font-semibold">
                {V.brand} {V.model}
              </h3>
              <p className="text-gray-300">${V.price}</p>

              <div className="flex justify-between items-center px-6 py-6">

                <button
                  onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/vehicle/edit/${V._id}`);
                  }} 
                className="bg-blue-500 hover:bg-blue-600 py-2 px-6 font-medium text-white rounded-2xl cursor-pointer">Edit</button>


                <button 
                onClick={(e) => handleDelete(e, V._id)}
                className="bg-red-500 hover:bg-red-600  py-2 px-4 font-medium text-white rounded-2xl cursor-pointer">Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyListings;
