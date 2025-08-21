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
    <div className=' flex items-center justify-center mt-22 px-8 py-8'>
        <div className='border-2 w-fit'>
            <div className=' flex flex-row gap-8 items-center justify-center mt-3'>
                <h1>Welcome Back</h1>
                <Link to= "/login">
                  <button>
                    Sign In
                  </button>
                
                </Link>
            </div>
            <div className=' px-8 py-8 '>
                <form className='py-4 gap-4 w-80 '
                onSubmit={handleSubmit}>
                    <h1>Create Account</h1>

                    <input
                      type='text'
                      placeholder='First Name'
                      name='firstName'
                      onChange={handleChange}
                      value={data.firstName}
                      required
                      className='py-4'
                    />

                    <input
                      type='text'
                      placeholder='Last Name'
                      name='lastName'
                      onChange={handleChange}
                      value={data.lastName}
                      required
                      className='py-4'
                    />

                                        <input
                      type='text'
                      placeholder='Phone Number'
                      name='phone'
                      onChange={handleChange}
                      value={data.phone}
                      required
                      className='py-4'
                    />

          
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
                        Sign Up
                    </button>
                </form>
            </div>
        </div>
    </div>
  )
}

export default signup;