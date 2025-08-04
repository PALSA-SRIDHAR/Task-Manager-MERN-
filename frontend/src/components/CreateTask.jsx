import React, { useState } from 'react'
import '../css/CreateTask.css'
import axios from 'axios'
import { useUser } from './Context'
import { useNavigate } from 'react-router-dom'

const CreateTask = () => {

  const {user}=useUser()
  const navigate=useNavigate()
  const [title,setTitle]=useState("")
  const [description,setDescription]=useState("")
  const [status,setStatus]=useState(false)
  const [DueDate,setDueDate]=useState("")
  const [startDate,setStartDate]=useState("")

  const handleSubmit=async(e)=>{
    e.preventDefault()
    try{
      const response=await axios.post(`http://localhost:5000/api/tasks/create`,{title,description,status,startDate,dueDate:DueDate,user}, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        })
      alert("Task Created Successfully")
      console.log(title,description,status,startDate,DueDate)
      navigate("/home")
    }
    catch(err){
      console.log(err)
    }
  }

  return (
    <div className="create-task-container">
      <h3>Create Task</h3>
      <form onSubmit={handleSubmit} className="create-task-form" >
        <input type='text' placeholder='Enter Title' required onChange={(e)=>setTitle(e.target.value)} /><br/>
        <textarea placeholder='Enter Description' required onChange={(e)=>setDescription(e.target.value)} /><br/>
        <input type='date' placeholder='Enter start Date' required onChange={(e)=>setStartDate(e.target.value)} /><br/>
        <input type='date' placeholder='Enter Due Date' required onChange={(e)=>setDueDate(e.target.value)} /><br/>  
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default CreateTask