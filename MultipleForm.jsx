import React, { useState } from "react";

function MultipleForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
  });

  const formSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div>
      <h2>Multiple Input Forms</h2>

      <form onSubmit={formSubmit}>
        <input
          name="name"
          type="text"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
        />

        <br />
        <br />

        <input
          name="email"
          type="text"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
        />

        <br />
        <br />

        <input
          name="age"
          type="text"
          placeholder="Enter your age"
          value={formData.age}
          onChange={handleChange}
        />

        <br />
        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default MultipleForm;