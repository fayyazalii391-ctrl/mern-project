import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const validationSchema = Yup.object({
  name: Yup.string().min(3, "Too short").required("Required"),
  email: Yup.string().email("Invalid email").required("Required"),
  password: Yup.string().min(6, "At least 6 chars").required("Required"),
});

function StudentSignup() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Student Sign Up</h2>
      <Formik
        initialValues={{ name: "", email: "", password: "" }}
        validationSchema={validationSchema}
        onSubmit={async (values, { resetForm }) => {
          try {
            console.log("Submitting:", values);
            const res = await fetch("http://localhost:5000/student/signup", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(values),
            });

            const data = await res.json();
            console.log("Server response:", data);

            alert(data.message);

            if (res.ok) {
              resetForm();
              navigate("/student/login");
            }
          } catch (error) {
            console.error("Signup error:", error);
            alert("Signup failed");
          }
        }}
      >
        <Form>
          <Field name="name" placeholder="Name" />
          <ErrorMessage name="name" component="div" />
          <br /><br />

          <Field name="email" type="email" placeholder="Email" />
          <ErrorMessage name="email" component="div" />
          <br /><br />

          <Field name="password" type="password" placeholder="Password" />
          <ErrorMessage name="password" component="div" />
          <br /><br />

          <button type="submit">Sign Up</button>
        </Form>
      </Formik>
    </div>
  );
}

export default StudentSignup;
