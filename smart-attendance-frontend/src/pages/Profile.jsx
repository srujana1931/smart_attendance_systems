import { useState } from "react";
import Layout from "../components/Layout";
import "../styles/Profile.css";


function Profile() {

  const [profile, setProfile] = useState({

    name: "Sravanthi",
    rollNumber: "22A91A0001",
    department: "Internet of Things",
    year: "3rd Year",
    email: "sravanthi@gmail.com",
    phone: "9876543210",
    password: ""

  });


  const [showPassword, setShowPassword] = useState(false);


  const handleChange = (e) => {

    setProfile({

      ...profile,
      [e.target.name]: e.target.value

    });

  };


  const updateProfile = () => {

    alert("Profile Updated Successfully");

  };


  const changePassword = () => {

    if(profile.password === ""){

      alert("Please enter new password");
      return;

    }

    alert("Password Changed Successfully");

  };


  const logout = () => {

    alert("Logged out successfully");

    window.location.href="/";

  };


  return (

    <Layout>


      <div className="profile-container">


        <h1>Student Profile</h1>



        <div className="profile-card">


          <div className="profile-icon">
            👨‍🎓
          </div>



          <label>Name</label>

          <input

            type="text"

            name="name"

            value={profile.name}

            onChange={handleChange}

          />



          <label>Roll Number</label>

          <input

            type="text"

            value={profile.rollNumber}

            readOnly

          />



          <label>Department</label>

          <input

            type="text"

            value={profile.department}

            readOnly

          />



          <label>Year</label>

          <input

            type="text"

            value={profile.year}

            readOnly

          />



          <label>Email</label>

          <input

            type="email"

            name="email"

            value={profile.email}

            onChange={handleChange}

          />



          <label>Phone Number</label>

          <input

            type="text"

            name="phone"

            value={profile.phone}

            onChange={handleChange}

          />



          <button onClick={updateProfile}>

            Update Profile

          </button>




          <hr />



          <h2>
            Security
          </h2>




          <button

            className="password-btn"

            onClick={() => setShowPassword(!showPassword)}

          >

            Change Password

          </button>




          {

            showPassword &&

            <div>


              <input

                type="password"

                name="password"

                placeholder="Enter New Password"

                value={profile.password}

                onChange={handleChange}

              />



              <button onClick={changePassword}>

                Save Password

              </button>


            </div>

          }





          <button

            className="logout-btn"

            onClick={logout}

          >

            Logout

          </button>



        </div>


      </div>


    </Layout>

  );

}


export default Profile;