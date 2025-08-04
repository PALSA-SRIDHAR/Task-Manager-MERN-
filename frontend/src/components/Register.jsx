import React, { useState } from 'react'
import '../css/Register.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {

  const navigate=useNavigate()

   const [name, setUsername]=useState("");
   const [email, setEmail]=useState("");
   const [password, setPassword]=useState("");

    const handleSubmit=async(e)=>{
        e.preventDefault()
        try{
          const response=await axios.post("http://localhost:5000/api/user/register",{name,email,password})
          console.log(name,email,password)
          alert("Registration successful")
          navigate("/")
        }
        catch(err){
          console.log(err)
        }
    }
  return (
    <div className="register-container">
        <h2>Register</h2>
        <form onSubmit={handleSubmit}>
            <label>Username</label><br />
            <input type="text" placeholder='Enter your name' onChange={(e)=>setUsername(e.target.value)} required/><br />
            <label>Email</label><br />
            <input type="email" placeholder='Enter your Email' onChange={(e)=>setEmail(e.target.value)} required /><br />
            <label>Password</label><br />
            <input type='password' placeholder='Enter your Password' onChange={(e)=>setPassword(e.target.value)} required/><br />
            <button type='submit'>Submit</button>
        </form>
    </div>
  )
}

export default Register