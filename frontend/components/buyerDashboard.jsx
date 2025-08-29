import React, { useState } from 'react';
import BuyerOverview from './buyer/BuyerOverview';
import SavedVehicle  from './buyer/savedVehicles';
import BuyerInquiries from './buyer/BuyerInquiries';
import Messages from './buyer/Messages';


const buyerDashboard = () => {
    const [activePage, setActivePage] = useState("overview");

    const renderContent = () => {
        switch(activePage){
            case "overview":
                return <BuyerOverview/>
             
            case "saved":
                return <SavedVehicle/> 
                
            case "inquiries":
                return <BuyerInquiries/>
                
            case "messages":
                return <Messages/>   
                
            default:
                return <h2>Select an option</h2>;    
        }
    }

  return (
    <div className='flex mt-28'>

        <div className='w-1/4 bg-gray-400 h-screen p-4'>
         <h2 className='text-lg font-bold mb-4'>Buyer Dashboard</h2>

         <button
         onClick={()=> setActivePage("overview")}
         className='block w-full text-left py-2 px-2 rounded-lg hover:bg-gray-200'
         >Overview</button>
         
         <button
         onClick={()=> setActivePage("saved")}
         className='block w-full text-left py-2 px-2 rounded-lg hover:bg-gray-200'
         >Saved Vehicle</button>

         <button
         onClick={()=> setActivePage("inquiries")}
         className='block w-full text-left py-2 px-2 rounded-lg hover:bg-gray-200'
         >My Inquiries</button>


         <button
         onClick={()=> setActivePage("messages")}
         className='block w-full text-left py-2 px-2 rounded-lg hover:bg-gray-200'
         >Messages</button>

        </div>

        <div className='w-3/4 p-6'>{renderContent()}</div>

    </div>
  )
}

export default buyerDashboard;