import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MenuIcon, SearchIcon, XIcon } from "lucide-react"
import logo from "../src/assets/logo.svg"

const Navbar = ({ isLoggedIn, onLogout }) => {

  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  console.log(isOpen);

  return (
    <div className="fixed top-0 left-0 z-50 w-full flex  items-center justify-center md:justify-between px-2 md:px-2 py-5 gap-4   ">
      
      <div className="max-md:pr-2 ">
      <Link to="/">
       <img src={logo} alt="logo" className="max-md:w-20 max-md:h-6 w-20 h-12 bg-black" />
      </Link>
      </div>
      

      <div className=" flex items-center justify-center gap-4 lg:gap-20  whitespace-nowrap">

      <div className={`max-md:absolute max-md:top-0 max-md:left-0 max-md:font-medium max-md:text-lg z-50 flex
      flex-col md:flex-row items-center max-md:justify-center gap-8 min-md:px-8 py-3 max-md:h-screen min-md:rounded-full
      backdrop-blur bg-black/70 md:bg-white/10 md:border border-gray-300/20 max-md:text-white overflow-hidden transition-[width]
      duration-300 ${isOpen ? 'max-md:w-full' : 'max-md:w-0'}`}>

        <XIcon className='md:hidden absolute top-6 right-6 w-6 h-6 cursor-pointer' onClick={()=> setIsOpen(!isOpen)} />

        <Link onClick={()=> {scrollTo(0,0); setIsOpen(false)}} to='/'>Home</Link>
        <Link onClick={()=> {scrollTo(0,0); setIsOpen(false)}} to='/about'>About Us</Link>
        <Link onClick={()=> {scrollTo(0,0); setIsOpen(false)}} to='/contact'>Contact Us</Link>

      </div>
  
     <div className=" flex max-sm:hidden ">

      
        <SearchIcon />
        <input className="border-2 w-40 h-6 border-gray-400 rounded-full px-4 "/>
        
      </div>  

       

   </div>

  

   <div className=" flex md:mr-8 max-md:mr-2 max-md:justify-end max-md:items-center ">

      {isLoggedIn ? (

        <div className="flex items-center gap-2">
          <button
            className="border-2 px-4 py-1 rounded-full bg-red-500 text-white whitespace-nowrap"
            onClick={onLogout}>
            Log Out
          </button>
          <button className="border-2 px-4 py-1 rounded-full bg-blue-500 text-white"
          onClick={() => navigate("/dashboard")}
          >
          Dashboard</button>
        </div>
      ) : (
        <div
          className={'flex justify-center items-center gap-6 md:gap-2 whitespace-nowrap  '}
        > 
          <Link to="/login" className="border-2 w-full h-full bg-gray-300 px-6 rounded-full">Login</Link>
          <Link to="/roleselect" className="border-2 w-full h-full bg-gray-300 px-6 rounded-full">Sign Up</Link>
        </div>
      )}

      

    
     
    </div>

    <MenuIcon className='max-md:ml-2 md:hidden w-6 h-6 cursor-pointer max-md:w-8 max-md:h-8' onClick={()=> setIsOpen(!isOpen)}/>
    
    </div>
  );
};

export default Navbar;
