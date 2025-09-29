import React from "react";
import { Heart } from "lucide-react";

const VehicleCard = ({ vehicle, onClick, isBuyer = false, isSaved = false, onToggleSave }) => {
  return (
    <div
      onClick={onClick}
      className="relative flex flex-col justify-between p-3 bg-gray-700 rounded-2xl hover:-translate-y-1 hover:shadow-lg transition duration-300 cursor-pointer w-full sm:w-64"
    >
      {/* Image container */}
      <div className="relative w-full h-52 rounded-lg overflow-hidden">
        <img
          src={
            vehicle.photos?.length > 0
              ? `http://localhost:5000/${vehicle.photos[0]}`
              : "/placeholder.jpg"
          }
          alt={vehicle.model || "Vehicle"}
          className="w-full h-full object-cover"
        />

        {/* Heart button: MUST be inside this relative container */}
        {isBuyer && (
          <button
            onClick={(e) => {
              e.stopPropagation(); // prevent parent click
              onToggleSave && onToggleSave(vehicle);
            }}
            className="absolute top-2 right-2 z-50 bg-white p-1 rounded-full shadow-md flex items-center justify-center"
          >
            <Heart
              size={24}
              stroke={isSaved ? "red" : "gray"}
              fill={isSaved ? "red" : "none"}
            />
          </button>
        )}
      </div>

      {/* Vehicle info */}
      <div className="mt-3" onClick={onClick}>
        <h3 className="text-white font-semibold">
          {vehicle.brand} {vehicle.model}
        </h3>
        <p className="text-gray-300">${vehicle.price}</p>
      </div>
    </div>
  );
};

export default VehicleCard;
