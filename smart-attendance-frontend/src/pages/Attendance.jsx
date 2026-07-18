import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import axios from "../api/api";
import "../styles/Attendance.css";


function Attendance() {


  const [students,setStudents] = useState([]);
  const [attendance,setAttendance] = useState({});
  const [attendanceList,setAttendanceList] = useState([]);



  useEffect(()=>{

    fetchStudents();
    fetchAttendance();

  },[]);



  const fetchStudents = async()=>{

    try{

      const response = await axios.get("/api/students");

      setStudents(response.data);

    }
    catch(error){

      console.log(error);

    }

  };




  const fetchAttendance = async()=>{

    try{

      const response = await axios.get("/api/attendance");

      setAttendanceList(response.data);

    }
    catch(error){

      console.log(error);

    }

  };




  const handleStatusChange=(id,status)=>{

    setAttendance({

      ...attendance,
      [id]:status

    });

  };




  const saveAttendance=async()=>{


    try{


      const today =
      new Date()
      .toISOString()
      .split("T")[0];



      for(const studentId in attendance){


        await axios.post(
          "/api/attendance/mark",
          null,
          {
            params:{
              studentId,
              date:today,
              status:attendance[studentId]
            }
          }
        );

      }



      alert("Attendance Saved Successfully");


      setAttendance({});

      fetchAttendance();


    }
    catch(error){

      console.log(error);

      alert("Unable to Save Attendance");

    }


  };





  const deleteAttendance=async(id)=>{


    if(!window.confirm("Delete this attendance record?"))
      return;


    try{


      await axios.delete(`/api/attendance/${id}`);


      alert("Attendance Deleted");


      fetchAttendance();


    }
    catch(error){

      console.log(error);

      alert("Delete Failed");

    }


  };






return(

<Layout>


<h1>
 Attendance Management
</h1>



{/* Mark Attendance */}


<table className="student-table">


<thead>

<tr>

<th>Roll No</th>
<th>Name</th>
<th>Department</th>
<th>Status</th>

</tr>

</thead>



<tbody>


{

students.map((student)=>(


<tr key={student.id}>


<td>
{student.rollNumber}
</td>


<td>
{student.name}
</td>


<td>
{student.department}
</td>



<td>

<select

value={attendance[student.id] || ""}

onChange={(e)=>

handleStatusChange(
student.id,
e.target.value
)

}

>

<option value="">
Select
</option>

<option value="PRESENT">
Present
</option>

<option value="ABSENT">
Absent
</option>


</select>


</td>


</tr>


))


}


</tbody>


</table>



<br/>


<button onClick={saveAttendance}>
Save Attendance
</button>





{/* Saved Attendance */}



<h1 style={{marginTop:"40px"}}>
Saved Attendance Records
</h1>




<table className="student-table">


<thead>

<tr>

<th>ID</th>
<th>Student</th>
<th>Date</th>
<th>Status</th>
<th>Action</th>

</tr>

</thead>



<tbody>


{

attendanceList.length===0 ?

<tr>

<td colSpan="5">
No Records Found
</td>

</tr>


:

attendanceList.map((item)=>(


<tr key={item.id}>


<td>
{item.id}
</td>


<td>
{
item.student?.name
}
</td>


<td>
{item.date}
</td>


<td

style={{

color:
item.status==="PRESENT"
?"green"
:"red"

}}

>

{item.status}

</td>



<td>


<button

className="delete-btn"

onClick={()=>deleteAttendance(item.id)}

>

Delete

</button>


</td>


</tr>


))


}


</tbody>


</table>



</Layout>


);


}


export default Attendance;