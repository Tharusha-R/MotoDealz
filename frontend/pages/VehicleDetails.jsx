import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";

const VehicleDetail = () => {
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false); // <-- new

  useEffect(() => {
    const fetchVehicle = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/vehicles/get/${id}`);
        if (res.data.success) {
          setVehicle(res.data.vehicle);
        }
      } catch (error) {
        console.error("Error fetching vehicle:", error);
      }
    };

    fetchVehicle();
  }, [id]);

  // Auto-slide photos every 3s — pauses when modal open OR when hovered
  useEffect(() => {
    if (vehicle?.photos?.length > 1 && !selectedPhoto && !isHovered) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % vehicle.photos.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [vehicle, selectedPhoto, isHovered]); // <-- added isHovered

  if (!vehicle) return <p className="text-center mt-20">Loading vehicle details...</p>;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? vehicle.photos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % vehicle.photos.length);
  };

  return (
    <div className="flex flex-col justify-center mx-auto items-center gap-8 p-6 mt-30 ">
      <div className="relative border-2 px-6 py-6 border-gray-500 rounded-lg">

        <div className="flex justify-center items-center">
        {/* 🔹 Top: Auto-sliding photo carousel */}
        <div
          className=" relative  w-120 h-80 max-sm:w-80 max-sm:h-60  overflow-hidden rounded-lg"
          onMouseEnter={() => setIsHovered(true)}   // <-- pause on hover
          onMouseLeave={() => setIsHovered(false)}  // <-- resume on leave
        >
          {vehicle.photos && vehicle.photos.length > 0 ? (
            vehicle.photos.map((photo, index) => (
              <motion.img
                key={index}
                src={`http://localhost:5000/${photo}`}
                alt={`${vehicle.brand} ${vehicle.model}`}
                onClick={() => {
                  setSelectedPhoto(`http://localhost:5000/${photo}`);
                  setCurrentIndex(index);
                }}
                className="absolute w-full h-full object-cover cursor-pointer"
                initial={{ x: 300, opacity: 0 }}
                animate={{
                  x: index === currentIndex ? 0 : -300,
                  opacity: index === currentIndex ? 1 : 0,
                }}
                transition={{ duration: 0.8 }}
              />
            ))
          ) : (
            <img src="/placeholder.jpg" alt="No photo" className="w-full h-full object-cover" />
          )}

          {/* Left Arrow */}
          {vehicle.photos?.length > 1 && (
            <button
              onClick={handlePrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-black bg-opacity-40
               text-white p-2 rounded-full hover:bg-opacity-70"
            >
              <ChevronLeft size={28} />
            </button>
          )}

          {/* Right Arrow */}
          {vehicle.photos?.length > 1 && (
            <button
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-black bg-opacity-40
               text-white p-2 rounded-full hover:bg-opacity-70"
            >
              <ChevronRight size={28} />
            </button>
          )}

          {/* Small dot indicators */}
          <div className="absolute bottom-3 left-1/2 transform-translate-x-1/2 flex gap-2">
            {vehicle.photos?.map((_, i) => (
              <div
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-3 h-3 rounded-full cursor-pointer ${
                  i === currentIndex ? "bg-white" : "bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
       </div>
        {/* 🔹 Bottom: Vehicle details */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex-1 mr-10 mt-10"
        >
          <h1 className="text-3xl font-bold mb-4">
            {vehicle.brand} {vehicle.model} ({vehicle.year})
          </h1>
          <p className="text-xl font-semibold text-green-600 mb-4">${vehicle.price}</p>
          <p className="text-gray-700 mb-4 whitespace-pre-line ">{vehicle.description}</p>
          
        </motion.div>

        {/* 🔹 Large photo modal */}
        {selectedPhoto && (
          <div
            className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
            onClick={() => setSelectedPhoto(null)}
          >
            <img
              src={selectedPhoto}
              alt="Large view"
              className="max-h-[90%] max-w-[90%] rounded-lg shadow-lg"
            />
          </div>
        )}

          {/* 🔹 Message Icon inside the border */}
        <button
          onClick={() => alert("Open chat here")}
          className="absolute bottom-4 right-4 bg-green-600 hover:bg-green-700 text-white p-3 rounded-full shadow-md cursor-pointer"
        >
          <MessageCircle size={22} />
        </button>

      </div>


    </div>
  );
};

export default VehicleDetail;
