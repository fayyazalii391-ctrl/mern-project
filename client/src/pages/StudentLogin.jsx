import { useState } from "react";
import { useNavigate } from "react-router-dom";

function StudentLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/student/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {

        localStorage.setItem("token", data.token);
        localStorage.setItem("studentId", data.student.id);
        localStorage.setItem("studentName", data.student.name);
        localStorage.setItem("studentEmail", data.student.email);

        alert("Login successful");
        navigate("/student/dashboard");
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error("Login request failed:", err);
      alert("Server error. Please try again later.");
    }
  };

  return (
    <div>
      <h2>Student Login</h2>
      <form onSubmit={handleSubmit}>
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required /><br /><br />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required /><br /><br />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default StudentLogin;
