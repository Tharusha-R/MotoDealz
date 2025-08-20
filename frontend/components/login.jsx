import React from 'react'
import {Link, useNavigate} from 'react-router-dom'
import axios from 'axios'
import { useState } from 'react'

const LogIn = ({ setIsLoggedIn }) => {
    
    const [data,setData] = useState({
        email: "",
        password: "",

    })

    const navigate = useNavigate();

    const [error, setError] = useState("")

    const handleChange = ({currentTarget:input})=>{
        setData({...data,[input.name]: input.value})
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const url = "http://localhost:5000/api/auth";
            const{data: res} = await axios.post(url, data, {withCredentials:true});
            localStorage.setItem("role", res.user.role);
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
    <div className=' flex items-center justify-center mt-22 px-8 py-8'>
        <div className='border-2 w-fit'>
            <div className=' px-8 py-8 '>
                <form className='py-4 gap-4 w-80 '
                onSubmit={handleSubmit}>
                    <h1>Login to your Account</h1>
                    
                     <input
                      type='email'
                      placeholder='Email'
                      name='email'
                      onChange={handleChange}
                      value={data.email}
                      required
                      className='py-4'
                    />

                     <input
                      type='password'
                      placeholder='Password'
                      name='password'
                      onChange={handleChange}
                      value={data.password}
                      required
                      className='py-4'
                    />
                    {error && <div>{error}</div>}

                    <button 
                    className=' border-2 px-4 py-1 rounded-full bg-red-500 text-white'
                    type='Submit'>
                       Log In
                    </button>
                </form>
            </div>
            <div className='flex flex-row gap-8 items-center justify-center mt-3'>
                <h1>New Here</h1>
                <Link to= "/signUp">
                  <button>
                    Sign Up
                  </button>
                
                </Link>
            </div>
        </div>
    </div>
  )
}

export default LogIn;