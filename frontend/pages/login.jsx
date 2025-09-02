import React from 'react'
import {Link, useNavigate} from 'react-router-dom'
import axios from 'axios'
import { useState } from 'react'

const logIn = ({ setIsLoggedIn }) => {

    const [data,setData] = useState({
        email: "",
        password: ""
    })

    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleChange = ({currentTarget:input})=>{
        setData({...data,[input.name]: input.value})
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const url = "http://localhost:5000/api/auth";
            const res = await axios.post(url, data, { withCredentials: true });
            setIsLoggedIn(true);
            navigate("/");

           
        } catch (error) {
            if(error.response && 
                error.response.status >= 400 &&
                error.response.status <= 500
            ){
                setError(error.response.data.message)
            }
            
        }
    }

  return (
    <div className=' flex items-center justify-center mt-42 px-8 py-8 '>
        <div className='border-2 w-fit py-4 '>
            <div className=' px-8 py-8 '>
                <form className='py-4 gap-4 w-80 '
                onSubmit={handleSubmit}>
                    <h1 className='mb-6 text-center text-lg font-medium'>Login to your Account</h1>
                    
                     <input
                      type='email'
                      placeholder='Email'
                      name='email'
                      onChange={handleChange}
                      value={data.email}
                      required
                      className='py-2 border w-full bg-gray-400 mb-4 rounded-lg px-2'
                    />

                     <input
                      type='password'
                      placeholder='Password'
                      name='password'
                      onChange={handleChange}
                      value={data.password}
                      required
                      className='py-2 border w-full bg-gray-400 rounded-lg px-2'
                    />
                    {error && <div>{error}</div>}
               
                  <div className='flex items-center justify-center mt-6'>
                    <button 
                    className=' border-2 px-4 py-1 text-lg w-30 rounded-full bg-red-500 text-white'
                    type='Submit'>
                       Log In
                    </button>

                  </div>    
                </form>
            </div>
            <div className='flex flex-row gap-8 items-center justify-center mt-3'>
                <h1>New Here</h1>
                <Link to= "/roleselect">
                  <button className=' font-medium text-green-800'>
                    Sign Up
                  </button>
                
                </Link>
            </div>
        </div>
    </div>
  )
}

export default logIn;