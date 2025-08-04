import {React,useEffect,useState} from 'react'
import '../css/Tasks.css'
import axios from 'axios'
import { useUser } from './Context';

const Tasks = () => {

  const [tasks,setTasks]=useState([])
  const {user}=useUser()

  const fetchTasks=async()=>{
    try{
      const response=await axios.get(`http://localhost:5000/api/tasks/getTasks/${user}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
      setTasks(response.data)
      console.log("Fetched tasks:", response);
    }
    catch(err){
      console.log(err)
    }
  }

  useEffect(()=>{
    fetchTasks();
  },[user])

  const updateTask=async(data)=>{
    try{
      const response=await axios.put(`http://localhost:5000/api/tasks/updateTask/${data._id}`,{...data,status:data.status?false:true}, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
      alert("Task updated Successfully")
      fetchTasks()
    }
    catch(err){
      console.log(err)
    }
  }
  const deleteTask=(data)=>{
    try{
      const response=axios.delete(`http://localhost:5000/api/tasks/deleteTask/${data._id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
      alert("Task deleted Successfully")
      fetchTasks()
    }
    catch(err){
      console.log(err)
    }
  }
  return (
    <div className="task-container">
      {tasks.map((task, index) => (
        <div className="task-card" key={index}>
          <p><strong>Title:</strong> {task.title}</p>
          <p><strong>Description:</strong> {task.description}</p>
          <div>
            <button
              className={`btn ${task.status ? 'btn-complete' : 'btn-pending'}`}
              onClick={()=>updateTask(task)}
            >
              {task.status ? "Mark as Pending" : "Mark as Complete"}
            </button>
            <button className="btn btn-delete" onClick={()=>deleteTask(task)} >Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Tasks