import { useState } from "react";
import Layout from "../components/Layout";
import "../styles/Faculty.css";

function Faculty() {
  const [facultyList, setFacultyList] = useState([]);

  const [faculty, setFaculty] = useState({
    name: "",
    empId: "",
    email: "",
    subject: "",
    department: "",
  });

  const handleChange = (e) => {
    setFaculty({
      ...faculty,
      [e.target.name]: e.target.value,
    });
  };

  const addFaculty = () => {
    if (
      faculty.name === "" ||
      faculty.empId === "" ||
      faculty.email === "" ||
      faculty.subject === "" ||
      faculty.department === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    setFacultyList([
      ...facultyList,
      {
        id: facultyList.length + 1,
        ...faculty,
      },
    ]);

    setFaculty({
      name: "",
      empId: "",
      email: "",
      subject: "",
      department: "",
    });
  };

  const deleteFaculty = (id) => {
    setFacultyList(facultyList.filter((item) => item.id !== id));
  };

  return (
    <Layout>

      <h1>Faculty Management</h1>

      <div className="faculty-form">

        <input
          type="text"
          name="name"
          placeholder="Faculty Name"
          value={faculty.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="empId"
          placeholder="Employee ID"
          value={faculty.empId}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={faculty.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={faculty.subject}
          onChange={handleChange}
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={faculty.department}
          onChange={handleChange}
        />

        <button onClick={addFaculty}>
          Add Faculty
        </button>

      </div>

      <table>

        <thead>

          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Employee ID</th>
            <th>Email</th>
            <th>Subject</th>
            <th>Department</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {facultyList.map((item) => (
            <tr key={item.id}>

              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.empId}</td>
              <td>{item.email}</td>
              <td>{item.subject}</td>
              <td>{item.department}</td>

              <td>
                <button
                  className="delete-btn"
                  onClick={() => deleteFaculty(item.id)}
                >
                  Delete
                </button>
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </Layout>
  );
}

export default Faculty;