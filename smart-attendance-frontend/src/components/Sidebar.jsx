import { Link } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaClipboardCheck,
  FaCalendarAlt,
  FaChartBar,
  FaUserCircle,
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="sidebar">

      <h2>SMART ATTENDANCE</h2>

      <Link to="/dashboard">
        <FaTachometerAlt /> Dashboard
      </Link>

      <Link to="/students">
        <FaUserGraduate /> Students
      </Link>

      <Link to="/faculty">
        <FaChalkboardTeacher /> Faculty
      </Link>

      <Link to="/attendance">
        <FaClipboardCheck /> Attendance
      </Link>

      <Link to="/leave">
        <FaCalendarAlt /> Leave
      </Link>

      <Link to="/reports">
        <FaChartBar /> Reports
      </Link>

      <Link to="/profile">
        <FaUserCircle /> Profile
      </Link>

    </div>
  );
}

export default Sidebar;