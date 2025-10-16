import { Routes, Route, Link, useLocation } from "react-router-dom";
import { useState } from "react";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import StudentLogin from "./pages/StudentLogin";
import StudentSignup from "./pages/StudentSignup";
import StudentDashboard from "./pages/StudentDashboard";
import "./App.css";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [teacherId, setTeacherId] = useState(null);
  const [portal, setPortal] = useState("teacher");

  const location = useLocation();
  const hideLayout = location.pathname === "/dashboard" || location.pathname === "/student/dashboard";

  return (
    <div className="portal">
      {!hideLayout && (
        <>
          <h1>{portal === "teacher" ? "Teacher Portal" : "Student Portal"}</h1>
          <div>
            <label>
              <input type="radio" value="teacher" checked={portal === "teacher"} onChange={() => setPortal("teacher")} /> Teacher
            </label>
            <label>
              <input type="radio" value="student" checked={portal === "student"} onChange={() => setPortal("student")} /> Student
            </label>
          </div>

          <nav>
            {portal === "teacher" ? (
              <>
                <Link to="/signup">Sign Up</Link> | <Link to="/login">Login</Link>
              </>
            ) : (
              <>
                <Link to="/student/signup">Sign Up</Link> | <Link to="/student/login">Login</Link>
              </>
            )}
          </nav>
        </>
      )}

      <Routes>
  {/* Teacher Routes */}
  <Route path="/signup" element={<SignUp />} />
  <Route path="/login" element={<Login setLoggedIn={setLoggedIn} setTeacherId={setTeacherId} />} />
  <Route path="/dashboard" element={<Dashboard loggedIn={loggedIn} setLoggedIn={setLoggedIn} teacherId={teacherId} />} />

  {/* Student Routes */}
  <Route path="/student/signup" element={<StudentSignup />} />
  <Route path="/student/login" element={<StudentLogin />} />
  <Route path="/student/dashboard" element={<StudentDashboard />} />
</Routes>

    </div>
  );
}

export default App;
