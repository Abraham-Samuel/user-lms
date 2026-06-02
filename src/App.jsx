import "./App.css";
import { Routes, Route } from "react-router-dom";
import StudentDashboard from "./pages/dashboard";
import AddStudent from "./pages/addStudent";
import EditStudent from "./pages/editStudent";


/* ---------------- APP ROUTES ---------------- */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<StudentDashboard />} />
      <Route path="/add" element={<AddStudent />} />
      <Route path="/edit/:id" element={<EditStudent />} />
    </Routes>
  );
}
