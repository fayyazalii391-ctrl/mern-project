import { useState, useEffect } from "react";

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    session: "",
    course: "",
    batchNo: "",
    batchId: "",
  });
  const [editingId, setEditingId] = useState(null);

  const token = localStorage.getItem("token");

  const fetchStudents = async () => {
    try {
      const res = await fetch("http://localhost:5000/teacher/students", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();

      if (res.ok) {
        setStudents(data);
      } else {
        alert(data.message || "Failed to fetch students");
      }
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);


  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = editingId
      ? `http://localhost:5000/teacher/students/${editingId}`
      : "http://localhost:5000/teacher/students";

    const method = editingId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Error saving student");
        return;
      }

      alert(editingId ? "Student updated!" : "Student added!");
      setForm({ name: "", session: "", course: "", batchNo: "", batchId: "" });
      setEditingId(null);
      fetchStudents();
    } catch (err) {
      console.error("Save error:", err);
      alert("Error saving student");
    }
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      session: student.session,
      course: student.course,
      batchNo: student.batchNo,
      batchId: student.batchId,
    });
    setEditingId(student._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      const res = await fetch(
        `http://localhost:5000/teacher/students/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Error deleting student");
        return;
      }

      alert("Student deleted successfully!");
      fetchStudents();
    } catch (err) {
      console.error("Delete error:", err);
      alert("Error deleting student");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div>
      <h2>Teacher Dashboard</h2>
      <button onClick={handleLogout} >
        Logout
      </button>

      <h3>{editingId ? "Update Student" : "Add New Student"}</h3>
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input type="text" name="name" placeholder="Student Name" value={form.name} onChange={handleChange} required /> <br /> <br />
        <input type="text" name="session" placeholder="Session" value={form.session} onChange={handleChange} required /> <br /> <br />
        <input type="text" name="course" placeholder="Course" value={form.course} onChange={handleChange} required /> <br /> <br />
        <input type="text" name="batchNo" placeholder="Batch No" value={form.batchNo} onChange={handleChange} required /> <br /> <br />
        <input type="text" name="batchId" placeholder="Batch ID" value={form.batchId} onChange={handleChange} required /> <br /> <br />
        <button type="submit">{editingId ? "Update Student" : "Add Student"}</button>
      </form>

      <h3>Student List</h3>
      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <table border="1" cellPadding="10" style={{ width: "100%", textAlign: "left" }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Session</th>
              <th>Course</th>
              <th>Batch No</th>
              <th>Batch ID</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student._id}>
                <td>{student.name}</td>
                <td>{student.session}</td>
                <td>{student.course}</td>
                <td>{student.batchNo}</td>
                <td>{student.batchId}</td>
                <td>
                  <button onClick={() => handleEdit(student)}>Edit</button>{" "}
                  <button onClick={() => handleDelete(student._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Dashboard;
