import React from 'react'
import SignUp from '../pages/signup'
import Login from '../pages/login'
import Home from '../pages/Home'
import AboutUs from '../pages/AboutUs'
import ContactUs from '../pages/ContactUs'
import { Route,Routes, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import InactivityHandler from '../components/inActiveHandler'
import { Toaster } from "react-hot-toast";
import Dashboard from '../pages/Dashboard'
import RoleSelect from '../components/RoleSelect'
import Footer from '../components/footer'
import AllVehicles from '../pages/AllVehicles'
import VehicleDetails from '../pages/VehicleDetails'
import EditVehicle from '../components/seller/EditVehicle'


const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(()=>{
    const checkAuth = async () => {
       try {
        const res = await axios.get("http://localhost:5000/api/auth/profile", { withCredentials: true });
        setIsLoggedIn(true);
      } catch (error) {
        setIsLoggedIn(false);
      }
    };
    checkAuth();
  },[]);


const handleLogout = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/logout", {}, { withCredentials: true });
          setIsLoggedIn(false);
          navigate("/login");
           window.location.reload(); 
    } catch (error) {
      console.error("Logout failed", error);
    }
  };  

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} /> 
      
      {isLoggedIn && <InactivityHandler onLogout={handleLogout} />}
      <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />

      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/roleselect' element={<RoleSelect/>}/>
        <Route path='/signUp' element={<SignUp/>} />
        <Route path='/login' element={<Login setIsLoggedIn={setIsLoggedIn} />}/>
        <Route path='/allvehicle' element={<AllVehicles/>}/>
        <Route path='/about' element={<AboutUs/>}/>
        <Route path='/contact' element={<ContactUs/>}/>
        <Route path='/dashboard' element={<Dashboard/>} />
        <Route path="/vehicle/:id" element={<VehicleDetails/>}/>
        <Route path='/vehicle/edit/:id' element={<EditVehicle/>} />


      </Routes>

      <Footer/>

      

   </> 
  )
}

export default App