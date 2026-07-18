import Layout from "../components/Layout";
import "../styles/Dashboard.css";


function Dashboard() {


  return (

    <Layout>


      <div className="dashboard-container">


        <h1>
          Dashboard
        </h1>


        <div className="welcome-box">

          <h2>
            Welcome back, Admin 👋
          </h2>

          <p>
            Monitor student attendance, faculty records and reports from one place.
          </p>

        </div>





        {/* Summary Cards */}


        <div className="dashboard-cards">


          <div className="dash-card">

            <h3>
              Total Students
            </h3>

            <h1>
              120
            </h1>

            <p>
              Registered Students
            </p>

          </div>




          <div className="dash-card">

            <h3>
              Present Today
            </h3>

            <h1>
              110
            </h1>

            <p>
              Students Present
            </p>

          </div>




          <div className="dash-card">

            <h3>
              Absent Today
            </h3>

            <h1>
              10
            </h1>

            <p>
              Students Absent
            </p>

          </div>




          <div className="dash-card">

            <h3>
              Attendance %
            </h3>

            <h1>
              92%
            </h1>

            <p>
              Overall Attendance
            </p>

          </div>


        </div>







        {/* Attendance Overview */}


        <div className="dashboard-section">


          <h2>
            Today's Attendance Overview
          </h2>


          <table>


            <thead>

              <tr>

                <th>
                  Department
                </th>

                <th>
                  Total Students
                </th>

                <th>
                  Present
                </th>

                <th>
                  Absent
                </th>

                <th>
                  Percentage
                </th>


              </tr>


            </thead>



            <tbody>


              <tr>

                <td>
                  Internet of Things
                </td>

                <td>
                  50
                </td>

                <td>
                  47
                </td>

                <td>
                  3
                </td>

                <td>
                  94%
                </td>

              </tr>




              <tr>

                <td>
                  Computer Science
                </td>

                <td>
                  40
                </td>

                <td>
                  36
                </td>

                <td>
                  4
                </td>

                <td>
                  90%
                </td>

              </tr>




              <tr>

                <td>
                  Electronics
                </td>

                <td>
                  30
                </td>

                <td>
                  27
                </td>

                <td>
                  3
                </td>

                <td>
                  90%
                </td>

              </tr>



            </tbody>


          </table>


        </div>






        {/* Recent Activity */}


        <div className="dashboard-section">


          <h2>
            Recent Activity
          </h2>


          <ul className="activity">


            <li>
              ✅ Attendance marked for IoT Department
            </li>


            <li>
              👨‍🎓 New student added - CHIKURTI SRAVANTHI
            </li>


            <li>
              📊 Monthly attendance report generated
            </li>


            <li>
              📝 Leave request received
            </li>


          </ul>


        </div>




      </div>


    </Layout>

  );


}


export default Dashboard;