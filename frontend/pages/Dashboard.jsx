import React from 'react'
import SellerDashboard from '../components/sellerDashboard'
import BuyerDashboard from '../components/buyerDashboard'
import { useState,useEffect } from 'react'

const Dashboard = () => {

    const [role, setRole] = useState();

    useEffect(() => {
    const savedRole = localStorage.getItem("role");
    if (savedRole) setRole(savedRole);
    }, []);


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