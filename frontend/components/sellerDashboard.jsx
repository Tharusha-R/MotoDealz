import React, { useState } from 'react'
import SellerOverview from './seller/sellerOverview';
import AddVehicle from './seller/addVehicle';
import MyListing from './seller/myListing';
import Profile from './seller/profile';

const sellerDashboard = () => {
    const [activePage, setActivePage] = useState("overview");

    const renderContent = () => {
        switch(activePage){
            case "overview":
                return <SellerOverview/>
             
            case "add":
                return <AddVehicle/> 
                
            case "listing":
                return <MyListing/>
                
            case "profile":
                return <Profile/>   
                
            default:
                return <h2>Select an option</h2>;    
        }
    }

  return (
    <div className='flex flex-col md:flex-row mt-28'>

        <div className='w-full md:h-screen md:w-1/4 bg-gray-400 p-4 flex md:flex-col flex-wrap'>
         <h2 className='text-lg font-bold mb-4'>Seller Dashboard</h2>

         <button
         onClick={()=> setActivePage("overview")}
         className={`block w-full text-left py-2 px-2 rounded-lg hover:bg-gray-200 hover:text-black 
        ${activePage === "overview" ? "bg-gray-500 text-white" : " " }`}
         >Overview</button>
         
         <button
         onClick={()=> setActivePage("add")}
         className={`block w-full text-left py-2 px-2 rounded-lg hover:bg-gray-200 hover:text-black 
        ${activePage === "add" ? "bg-gray-500 text-white" : " " }`}
         >Add Vehicle</button>

         <button
         onClick={()=> setActivePage("listing")}
         className={`block w-full text-left py-2 px-2 rounded-lg hover:bg-gray-200 hover:text-black 
        ${activePage === "listing" ? "bg-gray-500 text-white" : " " }`}
         >My Listings</button>


         <button
         onClick={()=> setActivePage("profile")}
         className={`block w-full text-left py-2 px-2 rounded-lg hover:bg-gray-200 hover:text-black 
        ${activePage === "profile" ? "bg-gray-500 text-white" : " " }`}
         >Profile</button>

        </div>

        <div className='w-full md:w-3/4 p-6'>{renderContent()}</div>

    </div>
  )
}

export default sellerDashboard