import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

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
            <div
              key={V._id}
              onClick={()=> navigate(`/vehicle/${V._id}`)}
              className="flex flex-col justify-between p-3 bg-gray-500 rounded-2xl hover:-translate-y-1 transition duration-300 w-66">
              <img
                src={ V.photos && V.photos.length > 0
                      ? `http://localhost:5000/${V.photos[0]}`
                      : "/placeholder.jpg"}
                alt={V.model || "Vehicle"}
                className="rounded-lg h-52 w-full object-fill cursor-pointer"/>

              <h3 className="mt-2 text-white font-semibold">{V.brand} {V.model}</h3>
              <p className="text-gray-300">${V.price}</p>

            </div>
          ))
        )}
      </div>



    </div>
  )
}

export default AllVehicles