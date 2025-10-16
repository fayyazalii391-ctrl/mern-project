import express from "express";
import Student from "../models/Student.js";
import jwt from "jsonwebtoken";

const router = express.Router();
const JWT_SECRET = "supersecretkey";


function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];
  jwt.verify(token, JWT_SECRET, (error, decoded) => {
    if (error) return res.status(403).json({ message: "Invalid token" });
    req.teacherId = decoded.id;
    next();
  });
}


router.post("/students", verifyToken, async (req, res) => {
  try {
    const { name, session, course, batchNo, batchId } = req.body;
    if (!name || !session || !course || !batchNo || !batchId) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newStudent = new Student({
      name,
      session,
      course,
      batchNo,
      batchId,
      teacherId: req.teacherId,
    });

    await newStudent.save();
    res.status(201).json({ message: "Student added successfully", newStudent });
  } catch (err) {
    console.error("Add student error:", err);
    res.status(500).json({ message: "Server error" });
  }
});


router.get("/students", verifyToken, async (req, res) => {
  try {
    const students = await Student.find({ teacherId: req.teacherId });
    res.json(students);
  } catch (err) {
    console.error("Fetch students error:", err);
    res.status(500).json({ message: "Server error" });
  }
});


router.put("/students/:id", verifyToken, async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Student not found" });
    res.json({ message: "Student updated successfully", updated });
  } catch (err) {
    console.error("Update student error:", err);
    res.status(500).json({ message: "Server error" });
  }
});


router.delete("/students/:id", verifyToken, async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Student not found" });
    res.json({ message: "Student deleted successfully" });
  } catch (err) {
    console.error("Delete student error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
