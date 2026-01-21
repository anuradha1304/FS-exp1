import React from "react";
import useForm from "./userForm";

const FormComponent = () => {
  const { values, errors, handleChange, validate } = useForm({
    name: "",
    email: "",
    password: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Form Submitted Successfully!");
      console.log("Form Data:", values);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: "20px" }}>
      <h2>Registration Form (Medium Level)</h2>

      <div style={{ marginBottom: "10px" }}>
        <label>Name:</label><br />
        <input
          type="text"
          name="name"
          value={values.name}
          onChange={handleChange}
        />
        <p style={{ color: "red", margin: "5px 0" }}>{errors.name}</p>
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>Email:</label><br />
        <input
          type="text"
          name="email"
          value={values.email}
          onChange={handleChange}
        />
        <p style={{ color: "red", margin: "5px 0" }}>{errors.email}</p>
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>Password:</label><br />
        <input
          type="password"
          name="password"
          value={values.password}
          onChange={handleChange}
        />
        <p style={{ color: "red", margin: "5px 0" }}>{errors.password}</p>
      </div>

      <button type="submit">Submit</button>
    </form>
  );
};

export default FormComponent;