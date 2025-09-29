import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MenuIcon, SearchIcon, XIcon } from "lucide-react"
import logo from "../src/assets/logo.png"

const Navbar = ({ isLoggedIn, onLogout }) => {

  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();


  return (
    <div className="fixed top-0 left-0 z-50 w-full flex  items-center justify-center md:justify-between px-2 md:px-2 
    lg:px-10 py-4 gap-4 max-md:gap-8 max-sm:gap-2 backdrop-blur-md bg-white/20 text-gray-700  ">
      
      <div className="max-md:pr-2 ">
      <Link to="/" 
      onClick={() => window.scrollTo(0, 0)}>
       <img src={logo} alt="logo" className="w-32 h-20  " />
      </Link>
      </div>
      

      <div className=" flex items-center justify-center gap-4 lg:gap-20  whitespace-nowrap">

      <div className={`max-md:absolute max-md:top-0 max-md:left-0 max-md:font-medium max-md:text-lg z-50 flex
      flex-col md:flex-row items-center max-md:justify-center gap-8 min-md:px-8 py-3 max-md:h-screen min-md:rounded-full
      backdrop-blur bg-black/70 md:bg-white/55 md:border border-gray-300/20 max-md:text-white overflow-hidden transition-[width]
      duration-300 ${isOpen ? 'max-md:w-full' : 'max-md:w-0'}`}>

        <XIcon className='md:hidden absolute top-6 right-6 w-6 h-6 cursor-pointer' onClick={()=> setIsOpen(!isOpen)} />

        <Link onClick={()=> {scrollTo(0,0); setIsOpen(false)}} to='/'>Home</Link>
        <Link onClick={()=> {scrollTo(0,0); setIsOpen(false)}} to='/allvehicle'>All Vehicles</Link>
        <Link onClick={()=> {scrollTo(0,0); setIsOpen(false)}} to='/about'>About Us</Link>
        <Link onClick={()=> {scrollTo(0,0); setIsOpen(false)}} to='/contact'>Contact Us</Link>

      </div>
  
     <div className=" flex max-lg:hidden ">

      
        <SearchIcon />
        <input className="border-2 w-40 h-6 border-gray-600 rounded-full px-4 "/>
        
      </div>  

       

   </div>

  

   <div className=" flex md:mr-8 max-md:mr-2 max-md:justify-end max-md:items-center ">

      {isLoggedIn ? (

        <div className="flex items-center gap-2">
          <button
            className="border-2 px-4 py-1 rounded-full bg-red-500 hover:bg-red-700 cursor-pointer text-white whitespace-nowrap"
            onClick={onLogout}>
            Log Out
          </button>
          <button className="border-2 px-4 py-1 rounded-full bg-blue-500 hover:bg-blue-700 cursor-pointer text-white"
          onClick={() => navigate("/dashboard")}
          >
          Dashboard</button>
        </div>
      ) : (
        <div
          className={'flex justify-center items-center gap-6 md:gap-2 whitespace-nowrap  '}
        > 
          <Link to="/login" className="border-2 w-26 h-full bg-gray-300 px-6 py-1 rounded-full">Login</Link>
          <Link to="/roleselect" className="border-2 w-26 h-full bg-gray-300 px-6 py-1  rounded-full">Sign Up</Link>
        </div>
      )}

      

    
     
    </div>

    <MenuIcon className='max-md:ml-2 md:hidden w-6 h-6 cursor-pointer max-md:w-10 max-md:h-10 ' onClick={()=> setIsOpen(!isOpen)}/>
    
    </div>
  );
};

export default Navbar;
