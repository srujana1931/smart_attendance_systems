import { useState } from "react";
import Layout from "../components/Layout";
import "../styles/Leave.css";

function Leave() {

  const [leave, setLeave] = useState({
    studentName: "",
    fromDate: "",
    toDate: "",
    leaveType: "",
    reason: "",
    status: "Pending"
  });

  const [leaves, setLeaves] = useState([]);


  const handleChange = (e) => {

    setLeave({
      ...leave,
      [e.target.name]: e.target.value
    });

  };


  const applyLeave = () => {

    setLeaves([
      ...leaves,
      {
        ...leave,
        id: leaves.length + 1
      }
    ]);


    setLeave({
      studentName:"",
      fromDate:"",
      toDate:"",
      leaveType:"",
      reason:"",
      status:"Pending"
    });

  };


  return (

    <Layout>

      <div className="content">

        <h1>Leave Management</h1>


        <div className="leave-form">


          <input
            type="text"
            name="studentName"
            placeholder="Student Name"
            value={leave.studentName}
            onChange={handleChange}
          />


          <input
            type="date"
            name="fromDate"
            value={leave.fromDate}
            onChange={handleChange}
          />


          <input
            type="date"
            name="toDate"
            value={leave.toDate}
            onChange={handleChange}
          />


          <select
            name="leaveType"
            value={leave.leaveType}
            onChange={handleChange}
          >

            <option value="">
              Select Leave Type
            </option>

            <option value="Sick Leave">
              Sick Leave
            </option>

            <option value="Casual Leave">
              Casual Leave
            </option>

            <option value="Emergency Leave">
              Emergency Leave
            </option>

          </select>


          <textarea
            name="reason"
            placeholder="Reason for Leave"
            value={leave.reason}
            onChange={handleChange}
          />


          <button onClick={applyLeave}>
            Apply Leave
          </button>


        </div>



        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Student</th>
              <th>From</th>
              <th>To</th>
              <th>Type</th>
              <th>Reason</th>
              <th>Status</th>
            </tr>
          </thead>


          <tbody>

          {
            leaves.map((item)=>(

              <tr key={item.id}>

                <td>{item.id}</td>
                <td>{item.studentName}</td>
                <td>{item.fromDate}</td>
                <td>{item.toDate}</td>
                <td>{item.leaveType}</td>
                <td>{item.reason}</td>
                <td>{item.status}</td>

              </tr>

            ))
          }

          </tbody>


        </table>


      </div>


    </Layout>

  );

}


export default Leave;