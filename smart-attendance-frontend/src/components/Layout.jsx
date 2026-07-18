import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "../styles/Layout.css";


function Layout({ children }) {


  const [darkMode, setDarkMode] = useState(false);



  return (

    <div className={darkMode ? "layout dark" : "layout"}>


      {/* Sidebar */}

      <div className="sidebar">


        <h2>
          SMART ATTENDANCE
        </h2>



        <ul>


          <li>
            <NavLink to="/dashboard">
              Dashboard
            </NavLink>
          </li>



          <li>
            <NavLink to="/students">
              Students
            </NavLink>
          </li>



          <li>
            <NavLink to="/faculty">
              Faculty
            </NavLink>
          </li>



          <li>
            <NavLink to="/attendance">
              Attendance
            </NavLink>
          </li>



          <li>
            <NavLink to="/leave">
              Leave
            </NavLink>
          </li>



          <li>
            <NavLink to="/reports">
              Reports
            </NavLink>
          </li>



          <li>
            <NavLink to="/profile">
              Profile
            </NavLink>
          </li>



        </ul>


      </div>





      {/* Right Side Content */}


      <div className="main-content">



        <div className="top-header">


          <button

            className="theme-btn"

            onClick={() => setDarkMode(!darkMode)}

          >

            {darkMode ? "☀️ Light" : "🌙 Dark"}

          </button>


        </div>



        {children}



      </div>




    </div>


  );

}


export default Layout;