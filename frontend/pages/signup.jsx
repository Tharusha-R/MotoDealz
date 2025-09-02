import React from 'react'
import {Link, useNavigate, useLocation} from 'react-router-dom'
import axios from 'axios'
import { useState } from 'react'


const signup = () => {

   const navigate = useNavigate();
   const location = useLocation();
   const [error, setError] = useState(" ");
   const roleFromNav = location.state?.role || " ";

    const [data,setData] = useState({
        firstName: "",
        lastName: "",
        phone:"",
        role: roleFromNav,
        email: "",
        password: ""
    })

    const handleChange = ({currentTarget:input})=>{
        setData({...data,[input.name]: input.value})
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if(!data.role){
           setError("Role is not selected")
           return
        }

        try {
            const url = "http://localhost:5000/api/users";
            const {data: res} = await axios.post(url, data);
            navigate('/login')
            console.log(res.message);
            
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
    <div className=' flex items-center justify-center mt-42 px-8 py-8'>
        <div className='border-2 w-fit py-4'>
            <div className=' flex flex-row gap-8 items-center justify-center mt-3'>
                <h1>Welcome Back</h1>
                <Link to= "/login">
                  <button className='text-green-800 font-medium'>
                    Sign In
                  </button>
                
                </Link>
            </div>
            <div className=' px-8 py-8 '>
                <form className='py-4 gap-4 w-80 '
                onSubmit={handleSubmit}>
                    <h1 className='mb-4 text-center font-medium text-lg'>Create Account</h1>

                    <input
                      type='text'
                      placeholder='First Name'
                      name='firstName'
                      onChange={handleChange}
                      value={data.firstName}
                      required
                      className='py-2 border w-full bg-gray-400 mb-4 rounded-lg px-2'
                    />

                    <input
                      type='text'
                      placeholder='Last Name'
                      name='lastName'
                      onChange={handleChange}
                      value={data.lastName}
                      required
                      className='py-2 border w-full bg-gray-400 mb-4 rounded-lg px-2'
                    />

                                        <input
                      type='text'
                      placeholder='Phone Number'
                      name='phone'
                      onChange={handleChange}
                      value={data.phone}
                      required
                      className='py-2 border w-full bg-gray-400 mb-4 rounded-lg px-2'
                    />

          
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
                      className='py-2 border w-full bg-gray-400 mb-4 rounded-lg px-2'
                    />
                    {error && <div>{error}</div>}

                    <div className=' flex items-center justify-center'>
                    <button 
                    className=' border-2 px-4 w-30 py-1 rounded-full bg-red-500 text-white'
                    type='Submit'>
                        Sign Up
                    </button>
                    </div>

                </form>
            </div>
        </div>
    </div>
  )
}

export default signup;