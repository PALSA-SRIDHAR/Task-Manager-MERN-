import React, { useState } from 'react'
import '../css/Register.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useUser } from './Context';

const Login = () => {

   const navigate=useNavigate()
   const {user,setUser}=useUser()
   const [email, setEmail]=useState("");
   const [password, setPassword]=useState("");

    const handleSubmit=async(e)=>{
        e.preventDefault()
        try{
          const response=await axios.post("http://localhost:5000/api/user/login",{email,password});
          localStorage.setItem('token', response.data.token);
          localStorage.setItem('user', response.data.user._id);
          setUser(response.data.user._id)
          console.log(response.data)
          alert("Login successful")
          navigate('/home')
        }
        catch(err){
          const message = err.response.data.message
          alert(message);
        }
    }


  return (
    <div className="register-container">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
            <label>Email</label><br />
            <input type="text" placeholder='Enter your Email' onChange={(e)=>setEmail(e.target.value)} required /><br />
            <label>Password</label><br />
            <input type='password' placeholder='Enter your Password' onChange={(e)=>setPassword(e.target.value)} required/><br />
            <button type='submit'>Submit</button>
        </form>
    </div>
  )
}

export default Login