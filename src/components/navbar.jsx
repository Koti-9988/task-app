import React from "react";
import {BrowserRouter, Routes, Route , Link} from "react-router-dom";

import ProtectedRoute from "../ProtectedRoute";


import Home from "../pages/Home";

import Products from "../pages/Products";
import About from "../pages/about";
import Login from "../Login";
import NotFound from "../NotFound";

import { useState } from "react";

import { FaSignInAlt ,FaUser } from "react-icons/fa";


function Navbar(){

  const [menuOpen, setMenuOpen] = useState(false);

return(

  <>
 
    <div className="nav_menu">

        <div className="logo">
          <h1>MyAPP</h1>
        </div>

              <div
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

        <nav className={`nav-links ${menuOpen ? "show" : ""}`} >
         {/* <Link to="/" className="navlink">Login</Link> */}
        <Link to="/home" className="navlink">Home</Link>
         <Link to="/about" className="navlink">About</Link>
        <Link to="/products" className="navlink">Services</Link>
        

        </nav>

        <div className="profile">
          
              <div>
          <Link to="/profile" className=""><FaUser  /> </Link> 

             </div>

        </div>

        

        <div className="logo-btn">
          <Link to="/" className=""><FaSignInAlt  /></Link>
        </div>

    </div>
  

    <div>

    
      <Routes>
        
        <Route path="/" element={<Login />}></Route>
        <Route path="/home" element={<Home />}></Route>
        <Route path="/about" element={
           <ProtectedRoute>
              <About />
           </ProtectedRoute>
         
          } >

          </Route>
         <Route path="/products" element={
          <ProtectedRoute>
            <Products />
          </ProtectedRoute>
          }>

          </Route>
          <Route path="*" element={<NotFound />} />
          
       </Routes>

    
    </div>
    
    
    </>
)


}
 export default Navbar;