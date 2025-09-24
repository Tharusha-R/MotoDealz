import React from "react";

const vehicleCard = ({ vehicle, onClick }) => (
  <div
    onClick={onClick}
    className="flex flex-col justify-between p-3 bg-gray-500 rounded-2xl hover:-translate-y-1 hover:shadow-lg transition duration-300 cursor-pointer w-full sm:w-64"
  >
    <img
      src={
        vehicle.photos?.length > 0
          ? `http://localhost:5000/${vehicle.photos[0]}`
          : "/placeholder.jpg"
      }
      alt={vehicle.model || "Vehicle"}
      className="rounded-lg h-52 w-full object-cover"
    />
    <h3 className="mt-2 text-white font-semibold">
      {vehicle.brand} {vehicle.model}
    </h3>
    <p className="text-gray-300">${vehicle.price}</p>
  </div>
);

export default vehicleCard;