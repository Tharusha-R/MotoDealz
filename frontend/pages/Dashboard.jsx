import React from 'react'
import SellerDashboard from '../components/sellerDashboard'
import BuyerDashboard from '../components/buyerDashboard'
import { useState,useEffect } from 'react'
import axios from "axios"

const Dashboard = () => {

    const [role, setRole] = useState();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRole = async () => {
          try {
            const res = await axios.get("http://localhost:5000/api/auth/profile", {
              withCredentials: true, // ✅ send cookie/session
            })
            console.log(res);
            setRole(res.data.user.role) // ✅ backend decides role
          } catch (err) {
            setRole(null)
          } finally {
            setLoading(false)
          }
        }
        fetchRole()
      }, [])


    if (loading) {
         return <h2 className="text-center mt-20 ">Loading dashboard...</h2>
    }

    else if (role === "Seller") {

        return <SellerDashboard/>

    }else if (role === "Buyer"){

        return  <BuyerDashboard/>
    } 

  return (
      
    <h2 className="text-center mt-10">❌ No role found. Please log in. </h2>

  )
}

export default Dashboard