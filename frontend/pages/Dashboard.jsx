import React from 'react'
import SellerDashboard from '../components/sellerDashboard'
import BuyerDashboard from '../components/buyerDashboard'

const Dashboard = () => {

    const role = localStorage.getItem("role");

    if (role === "Seller") {

        return <SellerDashboard/>

    }else if (role === "Buyer"){

        return  <BuyerDashboard/>
    } 

  return (
      
    <h2 className="text-center mt-10">❌ No role found. Please log in. </h2>

  )
}

export default Dashboard