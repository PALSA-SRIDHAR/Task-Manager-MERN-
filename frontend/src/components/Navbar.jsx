import React from 'react'
import {Link} from 'react-router-dom'
import '../css/Navbar.css'
import { useUser } from './Context'

const Navbar = () => {

  const {user,setUser}=useUser()
  const handleLogout=async()=>{
    localStorage.clear()
    setUser("")
    alert("You are Loggedout..!")
  }

  return (
    <div className='navbar'>
      <div>
        <h3>Task Manager</h3>
      </div>
      <div className="navbar-links">
      {!user && <Link to="/register" >Register</Link> }
      {!user &&  <Link to="/" >Login</Link> }
      {user &&  <Link to="/home" >Home</Link> }
      {user &&  <Link to="/tasks" >Tasks</Link> }
      {user &&  <Link to="/createtask" >Create Task</Link> }
      {user &&  <Link to='/' onClick={(e)=>handleLogout()} >LogOut</Link>}
      </div>
    </div>
  )
}
  
export default Navbar