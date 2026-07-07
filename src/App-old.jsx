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

function App() {
  const [tasks, setTasks] = useState([
{
      "id": 1,
      "text": "Learn React",
      "status": "Pending"
    },
    {
      "id": 2,
      "text": "Build Login Page",
      "status": "Completed"
    },
    {
      "id": 3,
      "text": "API Integration",
      "status": "In Progress"
    },
    {
      "id": 4,
      "text": "Redux Toolkit",
      "status": "Pending"
    },
    {
      "id": 5,
      "text": "Deploy App",
      "status": "Completed"
    }
  ]);


  const [taskText, setTaskText] = useState("");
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
            ? { ...task, text: taskText}
            : task
        )
      );
      setEditingId(null);
    } else {
      const newTask = {
        id: Date.now(),
        text: taskText,
        status:status,
        completed: false,
      };
      setTasks([...tasks, newTask]);
    }

    setTaskText("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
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
    setEditingId(task.id);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });


  // const Message="Hello, Welcome to Task Management Dashboard";

  // const user={
  //   name:"raju",
  //   city:"vijayawada"
  // }

  //    const user = [
  //        {
  //   role: "Admin",
  //   permissions: [
  //     "CREATE_USER",
  //     "EDIT_USER",
  //     "DELETE_USER"
  //   ]
  // },

  //     {
  //   role: "Manager",
  //   permissions: [
  //    "VIEW_USERS",
  //     "APPROVE_REQUESTS"
  //   ],

  // },

  //    {
  //   role: "Manager",
  //   permissions: [
  //    "VIEW_PROFILE"
  //   ],

  // },]
  // role: ["User","Admin","Manager"]

  const user = {
    role: "Admin"
  }


  // const hasPermission = permission =>
  //   user.permissions.includes(permission);

  //  const data=localStorage.setItem("role", data.role);
  //  const data=localStorage.getItem("role",data.role);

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


      {/* <div>
        <div >
      
      <p>Current theme: {darkMode ? "Dark" : "Light"}</p>

      <button onClick={toggleTheme}>
        Theme
      </button>
    </div>
      </div> */}

    
      
      <div>
{/* 
        <div>

          <Chat />

        </div> */}
       
        
        {/* {
  open && (
    <div className="modal">
      Employee Form
    </div>
  )
} */}



        {/* <button className="modal-btn" onClick={() => setOpen(true)}>
          Add Employee
        </button> */}



        {/* <Modal
          isOpen={open}
          onClose={() => setOpen(false)}
        >
         <Api />

        </Modal> */}

      </div>

      <div className="navbar">


        <Navbar />
        <br/>
        <br/>

        {/* <Button  text="Save"
        color="green"
        onClick={() => alert("Saved")} />

         <Button
        text="Delete"
        color="red"
        onClick={() => alert("Deleted")}
      /> */}


      {/* <Card title="International Yoga Event 2026" description="upcoming International Yoga Event held on 25th June 2026 at Mahatma Gandhi international stadium in hyderabad and event organized by NSS " /> */}


      </div>

      <br/>
     

        <div className="dashboard">


      <div className="stats-container">

        <div className="card total">
          <h3>Total Tasks</h3>
          <h1>{totalTasks}</h1>
        </div>

        <div className="card pending">
          <h3>Pending</h3>
          <h1>{pendingTasks}</h1>
        </div>

        <div className="card progress">
          <h3>In Progress</h3>
          <h1>{progressTasks}</h1>
        </div>

        <div className="card completed">
          <h3>Completed</h3>
          <h1>{completedTasks}</h1>
        </div>

      </div>

       </div>

       <br>
       </br>


      <div>


        {/* {
        user.permissions === "DELETE_USER" && (
              <div> <h1>you can access delete permission </h1></div>
           )
        }
         {
          user.permissions === "APPROVE_REQUESTS" && (
           <div> <h1>you can Approve Request permission </h1></div>
           )
        } */}




        {/* {user.role === "Admin" && (
          <AdminView />
        )}

        {user.role === "User" && (
          <UserView />
        )}

        {user.role === "Manager" && (
          <ManagerView />
        )}
         */}
      </div>




      {/*        
        <MessageContext.Provider value={user}>
          <TaskDashboard />
          <Profile />

        </MessageContext.Provider> */}

      {/* <TaskDashboard /> */}


      {/* <h1>Task Manager</h1> */}

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter task..."
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
        />
         {/* <label>Status</label> */}
          <select
            name="status"
            value={status}
            onChange={(e) => setTaskText(e.target.value)}
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>


        <button onClick={addTask}>
          {editingId ? "Update" : "Add"}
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
              <span>
                {task.status}
              </span>

            </div>

            {/* <div className="actions">
              <button
                className="edit"
                onClick={() => editTask(task)}
              >
                Edit
              </button>

              <button
                className="delete"
                onClick={() => deleteTask(task.id)}
              >
                Delete
              </button>
            </div> */}
          </li>
        ))}
      </ul>


      {/* <div className="api-calling">
        <Api />

      </div> */}
{/* 
      <div className="chart-data">

        <Chart />


      </div> */}

    </div>




  );
}

export default App;