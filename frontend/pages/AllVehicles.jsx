import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import VehicleCard from "../components/vehicleCard";

const AllVehicles = () => {

const [vehicles, setVehicles] = useState([]);
const navigate =useNavigate();


  useEffect(()=>
    {

    const fetchVehicles = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/vehicles/get");
        if (res.data.success){
          setVehicles(res.data.vehicles);
        }
      } catch (error) {
        console.error("Error fetching vehicles", error)
      }
    };

    fetchVehicles();

  }, []);


  return (

    <div className='flex flex-wrap px-6 md:px-22 py-4 mt-30 gap-4 '>

     <div className="flex flex-wrap max-sm:justify-center gap-8 mt-8 min-h-[300px] ">
        {vehicles.length === 0 ? (
          <p className="font-medium text-lg text-center ">No Vehicle found</p>
        ) : (
          
          vehicles.map((V) => (
            <VehicleCard
              key={V._id}
              vehicle={V}
              onClick={() => navigate(`/vehicle/${V._id}`)}
            />
          ))
        )}
      </div>



    </div>
  )
}

export default AllVehicles