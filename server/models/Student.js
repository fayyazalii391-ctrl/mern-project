import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  session: { type: String, required: true },
  course: { type: String, required: true },
  batchNo: { type: String, required: true },
  batchId: { type: String, required: true },
  teacherId: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" },
});

const Student = mongoose.model("Student", studentSchema);
export default Student;
