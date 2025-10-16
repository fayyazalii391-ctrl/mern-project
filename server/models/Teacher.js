// import mongoose from "mongoose";

// const teacherSchema = new mongoose.Schema({

//     name: { type: String, required: true }, 
//     email: {type: String, required: true, unique: true},
//     password : {type: String, required: true},
// },
// { collection: "TeacherData" } // If we want to use custom collection nanme in the mongoDB so, we can use this
// );

// const Teacher = mongoose.model("Teacher", teacherSchema);

// export default Teacher; // Otherwise the collection name will be in the mongoDB teachers as we take Teacher it's convert it into lowercase also add s

import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema({
name: { type: String, required: true },
email: { type: String, required: true, unique: true },
password: { type: String, required: true }, 
});

const Teacher = mongoose.model("Teacher", teacherSchema);
export default Teacher;

