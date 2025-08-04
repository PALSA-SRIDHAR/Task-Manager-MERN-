import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import Login from '../src/components/Login'
import Register from '../src/components/Register'
import Home from '../src/components/Home'
import Tasks from '../src/components/Tasks'
import CreateTask from '../src/components/CreateTask'
import './App.css'
import axios from 'axios'

const App = () => {
  
  return (
    <div className="app-container">
      <Navbar/>
        <div className="main-content">
          <Routes>
            <Route path='/' element={<Login/>} />
            <Route path='/register' element={<Register/>} />
            <Route path='/home' element={<Home/>} />
            <Route path='/tasks' element={<Tasks/>} />
            <Route path='/createtask' element={<CreateTask/>} />
          </Routes>
        </div>
      <Footer/>
    </div>
  )
}

export default App