import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setLoggedIn, setTeacherId }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      
      localStorage.setItem("token", data.token);
      localStorage.setItem("teacherId", data.teacher.id);

      setLoggedIn(true);
      setTeacherId(data.teacher.id);
      alert("Login successful");
      navigate("/dashboard");
    } catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong");
    }
  };

  return (
    <div>
      <h2>Teacher Login</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required/><br /> <br />
        <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required/><br /><br />
        <button type="submit">Login</button>
      </form>

      <p>
        Don’t have an account?{" "}
        <button onClick={() => navigate("/signup")}>Sign Up</button>
      </p>
    </div>
  );
}

export default Login;
