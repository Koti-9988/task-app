import React, { useState, useEffect } from "react";
import "./App.css";
// import { MessageContext } from "./MessageContext";
import TaskDashboard from "./TaskDashaboard";
import { useThemeStore } from "./store/themeStore";

import Chat from "./chat";


import Navbar from "./components/navbar";
import Api from "./Api";

import Profile from "./Profile";

import UserView from "./dashboard/user";
import ManagerView from "./dashboard/manager";
import AdminView from "./dashboard/admin";
import { data } from "react-router-dom";

import Modal from "./Modal";
import Button from "./button";
import Table from "./Table";

import Card from "./card";

import Chart from "./chart";
import { FaSun, FaMoon, FaTrash, FaEdit, FaPlus } from "react-icons/fa";



function App() {
  const [tasks, setTasks] = useState([
{
      "id": 1,
      "text": "Learn React",
      "status": "Pending",
      "dueDate": "2026-07-09"
    },
    {
      "id": 2,
      "text": "Build Login Page",
      "status": "Completed",
      "dueDate": "2026-06-16"
    },
    {
      "id": 3,
      "text": "API Integration",
      "status": "In Progress",
      "dueDate": "2026-05-02"
    },
    {
      "id": 4,
      "text": "Redux Toolkit",
      "status": "Pending",
      "dueDate": "2026-04-12"
    },
    {
      "id": 5,
      "text": "Deploy App",
      "status": "Completed",
      "dueDate": "2026-02-03"
    }
  ]);


  const [taskText, setTaskText] = useState("");
   const [taskStatu, setTaskStatu] = useState("");
   const [taskDuedate, setTaskDuedate] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("all");

  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!taskText.trim()) return;

    if (editingId) {
      setTasks(
        tasks.map((task) =>
          task.id === editingId
            ? { ...task, text: taskText, status:taskStatu,dueDate:taskDuedate}
            : task
        )
      );
      setEditingId(null);
    } else {
      const newTask = {
        id: Date.now(),
        text: taskText,
        status:taskStatu,
        dueDate:taskDuedate,
        completed: false,
      };
      setTasks([...tasks, newTask]);
    }

    setTaskText("");
  };

  const deleteTask = (id) => {

     const confirmDelete = window.confirm(
    "Are you sure you want to delete this task?"
  );

  if (!confirmDelete) return;

    setTasks(tasks.filter((task) => task.id !== id));

    alert("Task deleted successfully");

  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const editTask = (task) => {
    setTaskText(task.text);
    setTaskStatu(task.status);
    setTaskDuedate(task.dueDate);
    setEditingId(task.id);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  if (loading) {

    return "Loading.......";

    setLoading(true);

  }

 

 const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };


const totalTasks=tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const progressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  


  return (
    <div className="container" className={darkMode ? "app dark" : "app"}>


     

    
      
     

      <div className="navbar">


        <Navbar />
      

      </div>

      <br/>

       <div className="theme-toggles">
    
      {/* <p>Current theme: {darkMode ? "Dark" : "Light"}</p> */}

      <button onClick={toggleTheme}>
       <FaMoon />
      </button>
 
      </div>
     

        <div className="dashboard">


      <div className="stats-container">

        <div className="card total">
          <h3>Total Tasks</h3>
          <h1>{totalTasks}</h1>
        </div>

        <div className="card pending">
          <h3> Pending</h3>
          <h1>{pendingTasks}</h1>
        </div>

        <div className="card progress">
          <h3>In Progress</h3>
          <h1>{progressTasks}</h1>
        </div>

        <div className="card completed">
          <h3>  Completed</h3>
          <h1>{completedTasks}</h1>
        </div>

      </div>

       </div>

       <br>
       </br>



      <div className="input-section">
        <input
          type="text"
          placeholder="Enter task..."
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
        />
        
           <input
            type="date"
            
            name="dueDate"
            value={taskDuedate}
            onChange={(e) => setTaskDuedate(e.target.value)}
          />

           <select
            name="status"
            value={taskStatu}
            onChange={(e) => setTaskStatu(e.target.value)}
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>


        <button onClick={addTask}>
          {editingId ? <FaEdit /> : <FaPlus /> }
        </button>
      </div>

      <div className="filters">
        <button onClick={() => setFilter("all")}>
          All
        </button>

        <button onClick={() => setFilter("active")}>
          Active
        </button>

        <button onClick={() => setFilter("completed")}>
          Completed
        </button>
      </div>

      <ul className="task-list">
        {filteredTasks.map((task) => (
          <li key={task.id}>
            <div className="task-content">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
              />

              <span
                className={
                  task.completed ? "completed" : ""
                }
              >
                {task.text}
                
              </span>
             

            </div>

            <div className="action">

                {task.status}
             
            </div>

            <div className="action">

                {task.dueDate}
             
            </div>
           

            { <div className="actions">
              <button
                className="edit"
                onClick={() => editTask(task)}
              >
               <FaEdit /> Edit
              </button>

              <button
                className="delete"
                onClick={() => deleteTask(task.id)}
              >
                <FaTrash /> Delete
              </button>
            </div> }

          </li>
        ))}
      </ul>



    </div>



  );
}

export default App;