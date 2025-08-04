import React, { useEffect, useState } from 'react';
import '../css/Home.css'; 
import axios from 'axios';
import { useUser } from './Context';

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const {user}=useUser()
  const fetchTasks = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/tasks/getTasks/${user}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
      setTasks(response.data); 
    }
    catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [user]);

  return (
    <div className="task-list">
      {tasks.map(task => (
        <div key={task.id} className="task-item">
          <p><strong>Title: </strong>{task.title}</p>
          <p><strong>Description: </strong> {task.description}</p>
          <p><strong>Status: </strong> {task.status ? "Done" : "Pending"}</p>
          <p><strong>Start: </strong> {task.startDate}</p>
          <p><strong>Due: </strong> {task.dueDate}</p>
        </div>
      ))}
    </div>
  );
};

export default Home;
