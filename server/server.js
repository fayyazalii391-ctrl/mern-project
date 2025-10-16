import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Teacher from "./models/Teacher.js";
import StudentUser from "./models/StudentUser.js";
import teacherRoutes from "./routes/teacherRoutes.js"
import studentDashboardRoutes from "./routes/studentDashboardRoutes.js"

const app = express();
const PORT = 5000;
const JWT_SECRET = "supersecretkey";

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/mernproject")
  .then(() => console.log("MongoDB connected"))
  .catch((error) => console.error("MongoDB not connected:", error));


app.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const exists = await Teacher.findOne({ email });
    if (exists) return res.status(400).json({ message: "Email already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const teacher = new Teacher({ name, email, password: hashed });
    await teacher.save();

    res.json({ message: "Teacher registered successfully" });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const teacher = await Teacher.findOne({ email });
    if (!teacher) return res.status(400).json({ message: "Email not found" });

    const match = await bcrypt.compare(password, teacher.password);
    if (!match) return res.status(400).json({ message: "Incorrect password" });

    const token = jwt.sign({ id: teacher._id }, JWT_SECRET, { expiresIn: "6h" });

    res.json({
      message: "Login successful",
      token,
      teacher: { id: teacher._id, name: teacher.name, email: teacher.email },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
});


app.post("/student/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const exists = await StudentUser.findOne({ email });
    if (exists) return res.status(400).json({ message: "Email already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const student = new StudentUser({ name, email, password: hashed });
    await student.save();

    res.json({ message: "Student registered successfully" });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

app.post("/student/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const student = await StudentUser.findOne({ email });
    if (!student) return res.status(400).json({ message: "Email not found" });

    const match = await bcrypt.compare(password, student.password);
    if (!match) return res.status(400).json({ message: "Incorrect password" });

    const token = jwt.sign({ id: student._id }, JWT_SECRET, { expiresIn: "6h" });

    res.json({
      message: "Login successful",
      token,
      student: { id: student._id, name: student.name, email: student.email },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
});


app.use("/teacher", teacherRoutes);
app.use("/studentDashboard", studentDashboardRoutes);


app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
