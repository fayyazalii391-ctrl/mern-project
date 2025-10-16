import { useState, useEffect } from "react";

function StudentDashboard() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    fatherName: "",
    course: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  // const studentsPerPage = 5;

  const token = localStorage.getItem("token");

  const fetchStudents = async (page = 1) => {
    try {
      const res = await fetch(
        `http://localhost:5000/studentDashboard/all?page=${page}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (res.status === 401 || res.status === 403) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        window.location.href = "/login";
        return;
      }

      const data = await res.json();
      if (res.ok) {
        setStudents(data.students);
        setCurrentPage(data.currentPage);
        setTotalPages(data.totalPages);
      } else {
        alert(data.message || "Failed to fetch students");
      }
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  useEffect(() => {
    fetchStudents(currentPage);
  }, [currentPage]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = editingId
      ? `http://localhost:5000/studentDashboard/${editingId}`
      : "http://localhost:5000/studentDashboard/add";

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
      setForm({ name: "", fatherName: "", course: "" });
      setEditingId(null);
      fetchStudents(currentPage);
    } catch (err) {
      console.error("Save error:", err);
      alert("Error saving student");
    }
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      fatherName: student.fatherName,
      course: student.course,
    });
    setEditingId(student._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      const res = await fetch(`http://localhost:5000/studentDashboard/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Error deleting student");
        return;
      }

      alert("Student deleted successfully!");
      if (students.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      } else {
        fetchStudents(currentPage);
      }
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
    <div >
      <h2 >Student Dashboard</h2>
      <button onClick={handleLogout}>
        Logout
      </button>

      <h3>{editingId ? "Update Student" : "Add New Student"}</h3>
      <form onSubmit={handleSubmit} >
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <br />
        <br />
        <input
          type="text"
          name="fatherName"
          placeholder="Father Name"
          value={form.fatherName}
          onChange={handleChange}
          required
        />
        <br />
        <br />
        <select
          name="course"
          value={form.course}
          onChange={handleChange}
          required
        >
          <option value="">Select Course</option>
          <option value="Web Development">Web Development</option>
          <option value="Graphic Design">Graphic Design</option>
          <option value="AI & Machine Learning">AI & Machine Learning</option>
          <option value="Mobile App Development">Mobile App Development</option>
        </select>
        <br />
        <br />
        <button type="submit">{editingId ? "Update Student" : "Add Student"}</button>
      </form>

      <h3>Student List</h3>
      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <>
          <table border="1" cellPadding="10" style={{ width: "100%", textAlign: "left" }}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Father Name</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id}>
                  <td>{student.name}</td>
                  <td>{student.fatherName}</td>
                  <td>{student.course}</td>
                  <td>
                    <button onClick={() => handleEdit(student)}>Edit</button>{" "}
                    <button onClick={() => handleDelete(student._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div style={{ marginTop: "10px", textAlign: "center" }}>
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Prev
            </button>
            <span style={{ margin: "0 10px" }}>
              Page {currentPage} of {totalPages}
            </span>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default StudentDashboard;
