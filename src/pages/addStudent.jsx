import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getStudents, saveStudents } from "../config/storage";

/* ---------------- ADD STUDENT ---------------- */
function AddStudent() {
  const navigate = useNavigate();

  const initialForm = {
    name: "",
    email: "",
    phone: "",
  };

  const [form, setForm] = useState(initialForm);

  const handleSubmit = (e) => {
    e.preventDefault();

    const students = getStudents();

    const newStudent = {
      id: crypto.randomUUID(),
      ...form,
    };

    const updatedStudentForm = [...students, newStudent];

    saveStudents(updatedStudentForm);
    navigate("/");
  };

  return (
    <section id="formPage" className="page">
      <div className="form-card">
        <h2 id="formTitle">Add Student</h2>

        <form onSubmit={handleSubmit} id="studentForm">
          <div className="form-group">
            <label htmlFor="name">Full Name:</label>
            <input
              id="name"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              id="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone:</label>
            <input
              id="phone"
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="primary-btn">
              Save Student
            </button>

            <button type="button" onClick={() => navigate("/")}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default AddStudent;