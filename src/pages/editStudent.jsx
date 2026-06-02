import { useNavigate, useParams } from "react-router-dom";
import { getStudents, saveStudents } from "../config/storage";
import { useState } from "react";

/* ---------------- EDIT STUDENT ---------------- */
function EditStudent() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const student = getStudents().find((item) => item.id === id) || {
    name: "",
    email: "",
    phone: "",
  };

  const [form, setForm] = useState(student);

  const handleUpdate = (e) => {
    e.preventDefault();

    const students = getStudents();

    const updatedStudentData = students.map((student) =>
      student.id === id ? { ...student, ...form, id: student.id } : student,
    );

    saveStudents(updatedStudentData);
    navigate("/");
  };

  return (
    <section id="editFormPage" className="page">
      <div className="form-card">
        <h2>Edit Student</h2>

        <form onSubmit={handleUpdate} id="editStudentForm">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              id="name"
              name="fullname-edit"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email-edit"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input
              type="text"
              id="phone"
              name="phone-edit"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="primary-btn">
              Update Student
            </button>

            <button
              type="button"
              onClick={() => navigate("/")}
              className="secondary-btn"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default EditStudent;