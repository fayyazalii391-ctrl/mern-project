import mongoose from "mongoose";

const studentDashboardSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    fatherName: { type: String, required: true },
    course: { type: String, required: true },
    studentUserId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  },
  { timestamps: true }
);

 const StudentDashboard = mongoose.model("StudentDashboard", studentDashboardSchema);
export default StudentDashboard;