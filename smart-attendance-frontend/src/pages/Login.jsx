import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

function Login() {

  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [showPassword,setShowPassword] = useState(false);
  const [error,setError] = useState("");


  const adminEmail = "admin@smartattendance.com";
  const adminPassword = "Admin@123";


  const login = () => {


    if(email === "" || password === ""){

      setError("Please enter email and password");
      return;

    }


    if(email === adminEmail && password === adminPassword){

      setError("");

      navigate("/dashboard");

    }
    else{

      setError("Invalid email or password");

    }

  };



  return (

    <div className="login-page">


      <div className="login-card">


        <div className="logo">

          🎓

        </div>



        <h1>
          SMART ATTENDANCE
        </h1>


        <p>
          Admin Login Portal
        </p>



        <div className="input-box">

          <input

          type="email"

          placeholder="Enter Email Address"

          value={email}

          onChange={(e)=>setEmail(e.target.value)}

          />

        </div>





        <div className="input-box password">


          <input

          type={showPassword ? "text":"password"}

          placeholder="Enter Password"

          value={password}

          onChange={(e)=>setPassword(e.target.value)}

          />



          <span onClick={()=>setShowPassword(!showPassword)}>

            {showPassword ? "🙈":"👁️"}

          </span>


        </div>





        {
          error &&

          <div className="error">

            {error}

          </div>

        }




        <button onClick={login}>

          LOGIN

        </button>




        <h5>

          Smart Attendance Management System

        </h5>


      </div>


    </div>

  );

}


export default Login;