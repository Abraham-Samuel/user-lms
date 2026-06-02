import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getStudents, saveStudents } from "../config/storage";
import Header from "../components/header";
import SearchInput from "../components/search";
import StudentTable from "../components/table";

/* ---------------- DASHBOARD ---------------- */
function StudentDashboard() {
  const navigate = useNavigate();

  const [students, setStudents] = useState(() => getStudents());
  const [search, setSearch] = useState("");

  const filterStudent = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase()),
  );

  const handleDelete = (id) => {
    const updated = students.filter((student) => student.id !== id);
    setStudents(updated);
    saveStudents(updated);
  };

  return (
    <div className="container">
      <Header onAdd={() => navigate("/add")} />

      <SearchInput search={search} setSearch={setSearch} />

      <StudentTable
        students={filterStudent}
        onEdit={(id) => navigate(`/edit/${id}`)}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default StudentDashboard;