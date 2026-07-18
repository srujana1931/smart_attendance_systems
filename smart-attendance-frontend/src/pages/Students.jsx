import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import "../styles/Students.css";
import axios from "../api/api";

function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  const [student, setStudent] = useState({
    id: null,
    rollNumber: "",
    name: "",
    department: "",
    section: "",
    status: "PRESENT",
    photo: "",
  });

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    getStudents();
  }, []);

  // Fetch Students
  const getStudents = async () => {
    try {
      const response = await axios.get("/api/students");
      setStudents(response.data);
    } catch (error) {
      console.error(error);
      alert("Unable to fetch students");
    }
  };

  // Handle Input
  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  // Reset Form
  const resetForm = () => {
    setStudent({
      id: null,
      rollNumber: "",
      name: "",
      department: "",
      section: "",
      status: "PRESENT",
      photo: "",
    });
    setIsEditing(false);
  };

  // Add Student
  const addStudent = async () => {
    if (
      !student.rollNumber ||
      !student.name ||
      !student.department ||
      !student.section
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("/api/students", student);
      alert("Student Added Successfully");
      resetForm();
      getStudents();
    } catch (error) {
      console.error(error);
      alert("Unable to Add Student");
    }
  };

  // Edit Student
  const editStudent = (item) => {
    setStudent({
      id: item.id,
      rollNumber: item.rollNumber,
      name: item.name,
      department: item.department,
      section: item.section,
      status: item.status,
      photo: item.photo || "",
    });

    setIsEditing(true);
  };

  // Update Student
  const updateStudent = async () => {
    try {
      await axios.put(`/api/students/${student.id}`, student);

      alert("Student Updated Successfully");

      resetForm();
      getStudents();
    } catch (error) {
      console.error(error);
      alert("Unable to Update Student");
    }
  };

  // Delete Student
  const deleteStudent = async (id) => {
    if (!window.confirm("Delete this student?")) return;

    try {
      await axios.delete(`/api/students/${id}`);

      alert("Student Deleted Successfully");

      getStudents();
    } catch (error) {
      console.error(error);
      alert("Unable to Delete Student");
    }
  };

  // Search Filter
  const filteredStudents = students.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.rollNumber.toLowerCase().includes(search.toLowerCase())
  );
    return (
    
  <Layout>
    <h1 className="page-title">Student Management</h1>

    <br />

    <input
      type="text"
      placeholder="🔍 Search by Name or Roll Number"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        width: "350px",
        padding: "10px",
        marginBottom: "20px",
        borderRadius: "8px",
        border: "1px solid gray",
      }}
    />

    <div className="student-form">
      <input
        type="text"
        name="rollNumber"
        placeholder="Roll Number"
        value={student.rollNumber}
        onChange={handleChange}
      />

      <input
        type="text"
        name="name"
        placeholder="Student Name"
        value={student.name}
        onChange={handleChange}
      />

      <input
        type="text"
        name="department"
        placeholder="Department"
        value={student.department}
        onChange={handleChange}
      />

      <input
        type="text"
        name="section"
        placeholder="Section"
        value={student.section}
        onChange={handleChange}
      />

      <select
        name="status"
        value={student.status}
        onChange={handleChange}
      >
        <option value="PRESENT">Present</option>
        <option value="ABSENT">Absent</option>
      </select>

      {isEditing ? (
        <>
          <button onClick={updateStudent}>
            Update Student
          </button>

          <button
            className="cancel-btn"
            onClick={resetForm}
          >
            Cancel
          </button>
        </>
      ) : (
        <button onClick={addStudent}>
          Add Student
        </button>
      )}
    </div>

    <table className="student-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Roll No</th>
          <th>Name</th>
          <th>Department</th>
          <th>Section</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {filteredStudents.length === 0 ? (
          <tr>
            <td colSpan="7" style={{ textAlign: "center" }}>
              No Students Found
            </td>
          </tr>
        ) : (
          filteredStudents.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.rollNumber}</td>
              <td>{item.name}</td>
              <td>{item.department}</td>
              <td>{item.section}</td>

              <td
                style={{
                  color: item.status === "PRESENT" ? "green" : "red",
                  fontWeight: "bold",
                }}
              >
                {item.status}
              </td>

              <td>
                <button
                  className="edit-btn"
                  onClick={() => editStudent(item)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteStudent(item.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  </Layout>
);
}

export default Students;