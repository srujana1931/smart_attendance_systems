import Layout from "../components/Layout";
import "../styles/Reports.css";


function Reports() {

  return (

    <Layout>


      <div className="content">


        <h1>
          Attendance Reports
        </h1>



        <div className="cards">


          <div className="card">

            <h2>
              92%
            </h2>

            <p>
              Overall Attendance
            </p>

          </div>



          <div className="card">

            <h2>
              500
            </h2>

            <p>
              Total Students
            </p>

          </div>




          <div className="card">

            <h2>
              460
            </h2>

            <p>
              Present Today
            </p>

          </div>




          <div className="card">

            <h2>
              40
            </h2>

            <p>
              Absent Today
            </p>

          </div>



        </div>





        <div className="report-table">


          <h2>
            Monthly Attendance Report
          </h2>




          <table>


            <thead>

              <tr>

                <th>
                  Student
                </th>

                <th>
                  Total Days
                </th>

                <th>
                  Present
                </th>

                <th>
                  Absent
                </th>

                <th>
                  Attendance %
                </th>

              </tr>

            </thead>




            <tbody>


              <tr>

                <td>
                  Rahul
                </td>

                <td>
                  30
                </td>

                <td>
                  28
                </td>

                <td>
                  2
                </td>

                <td>
                  93%
                </td>

              </tr>




              <tr>

                <td>
                  Anjali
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



      </div>



    </Layout>

  );

}


export default Reports;