import React, {  useState ,useRef } from 'react'
import Bg from "../src/assets/background.jpg"
import { ArrowRight } from 'lucide-react'
import BlurCircle from '../components/BlurCircle'
import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const Home = () => {

  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  const navigate = useNavigate();

  const [vehicles, setVehicles] = useState([]);

  useEffect(()=>
    {

    const fetchVehicles = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/vehicles/lastfive");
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
   <>
     <div
      ref ={ref}
      className=" relative flex flex-col items-start justify-center gap-4 px-6 md:px-16 lg:px-36 h-screen "
     >

        <motion.div
        className=' absolute inset-0'
        style={{
        backgroundImage: `url(${Bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        opacity:"0.90",
        y, scale
      }} >
        </motion.div>

  
      <motion.div 
      style={{y , scale}}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className=' flex flex-col gap-4  z-20 mt-8   '>

         <h1 className=' text-5xl md:text-[70px] md:leading-18 font-semibold max-w-180'>The Marketplace <br/> for Buying and Selling Vehicles</h1>
         <p className='max-w-md p-6 max-sm:p-2 rounded-3xl font-medium backdrop-blur-md bg-white/20 text-gray-700 '>MotoDealz makes it easy to find your next car, bike, or van, or sell your
           vehicle quickly and securely. Browse thousands of listings, compare prices, and connect directly with trusted buyers 
           and sellers—all in one place.</p>

         <button className=' flex item center w-44 whitespace-nowrap text-sm px-6 py-3 gap-1 bg-red-500 hover:bg-red-700 transition rounded-full font-medium cursor-pointer  '>
           Explore Vehicles
           <ArrowRight className='w-5 h-5'/>
         </button>  

      </motion.div>   

    </div>


    <div className='px-6 md:px-16 lg:px-24 xl:px-44 overflow-hidden'>
      
      <div className='relative flex items-center justify-between pt-20 pb-10 '>
        <BlurCircle top='10px' right='10px'/>
        <h1 className=' relative z-20 text-black font-medium'>All vehicle</h1>

        <div className='mr-16 relative z-20'>
        <button onClick={()=> {navigate('/allvehicle'); scrollTo(0,0)} }  className='group flex items-center gap-2 text-sm
         text-black cursor-pointer '>
              View All
          <ArrowRight className='group-hover:translate-x-0.5 transition w-4.5 h-4.5'/>
        </button>  
        </div>

      </div>

    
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

       <div className='flex justify-center mt-20'> 
            <button onClick={()=> {navigate('/allvehicle'); scrollTo(0,0)} } 
            className='px-10 py-3 text-sm bg-blue-500 hover:bg-blue-700 transition rounded-md 
            font-medium cursor-pointer'> Show more </button>
        </div>

      
    </div>
    
   </>     
   
  )
}

export default Home