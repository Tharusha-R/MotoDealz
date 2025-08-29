import React, {  useState ,useRef } from 'react'
import Bg from "../src/assets/background.jpg"
import { ArrowRight } from 'lucide-react'
import BlurCircle from '../components/BlurCircle'
import { motion, useScroll, useTransform } from 'framer-motion';





const Home = () => {


  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);




  return (
   <>
     <div
      ref ={ref}
      className=" relative flex flex-col items-start justify-center gap-4 px-6 md:px-16 lg:px-36 h-screen "  >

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
         <p className='max-w-md p-6 rounded-3xl font-medium backdrop-blur-md bg-white/20 text-gray-700 '>MotoDealz makes it easy to find your next car, bike, or van, or sell your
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
        <h1 className='text-black font-medium'>All vehicle</h1>
        

      </div>

    </div>
    
   </>     
   
  )
}

export default Home