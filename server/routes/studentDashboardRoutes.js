import express from "express";
import jwt from "jsonwebtoken";
import StudentDashboard from "../models/StudentDashboard.js";
import StudentUser from "../models/StudentUser.js";

const router = express.Router();
const JWT_SECRET = "supersecretkey";


function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1]; 

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err)
      return res.status(403).json({ message: "Session expired. Please login again." });

    req.user = decoded; 
    next();
  });
}

router.get("/", verifyToken, async (req, res) => {
  try {
    const student = await StudentUser.findById(req.user.id).select("-password");
    if (!student) return res.status(404).json({ message: "Student not found" });

    res.json({ message: "Welcome to student dashboard", student });
  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({ message: "Server error" });
  }
});


router.post("/add", verifyToken, async (req, res) => {
  try {
    const { name, fatherName, course } = req.body;
    if (!name || !fatherName || !course)
      return res.status(400).json({ message: "All fields required" });

    const student = new StudentDashboard({
      name,
      fatherName,
      course,
      studentUserId: req.user.id, 
    });

    await student.save();
    res.status(201).json({ message: "Student added successfully", student });
  } catch (err) {
    console.error("Add error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/all", verifyToken, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 5;
    const skip = (page - 1) * limit;

    const students = await StudentDashboard.find({ studentUserId: req.user.id })
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await StudentDashboard.countDocuments({ studentUserId: req.user.id }); 

    res.status(200).json({
      students,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
    });
  } catch (err) {
    console.error("Pagination error:", err);
    res.status(500).json({ message: "Server error" });
  }
});


router.put("/:id", verifyToken, async (req, res) => {
  try {
    const { name, fatherName, course } = req.body;

    const updated = await StudentDashboard.findOneAndUpdate(
      { _id: req.params.id, studentUserId: req.user.id },
      { name, fatherName, course },
      { new: true }
    );

    if (!updated)
      return res.status(404).json({ message: "Student not found" });

    res.status(200).json({ message: "Student updated successfully", student: updated });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ message: "Server error" });
  }
});


router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const deleted = await StudentDashboard.findOneAndDelete({
      _id: req.params.id,
      studentUserId: req.user.id, 
    });

    if (!deleted)
      return res.status(404).json({ message: "Student not found" });

    res.status(200).json({ message: "Student deleted successfully" });
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
