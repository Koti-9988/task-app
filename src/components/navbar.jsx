import React from "react";
import {BrowserRouter, Routes, Route , Link} from "react-router-dom";

import ProtectedRoute from "../ProtectedRoute";


import Home from "../pages/Home";

import Products from "../pages/Products";
import About from "../pages/about";
import Login from "../Login";


function Navbar(){


return(

  <>
 
    <div className="navbar">
        <nav>
         <Link to="/" className="navlink">Login</Link>
        <Link to="/home" className="navlink">Home</Link>
         <Link to="/about" className="navlink">About</Link>
        <Link to="/products" className="navlink">Products</Link>

        </nav>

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
       </Routes>

    
    </div>
    
    
    </>
)


}
 export default Navbar;