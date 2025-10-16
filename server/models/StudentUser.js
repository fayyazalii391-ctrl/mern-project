import mongoose from "mongoose";

const studentUserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

const StudentUser = mongoose.model("StudentUser", studentUserSchema);

export default StudentUser;
