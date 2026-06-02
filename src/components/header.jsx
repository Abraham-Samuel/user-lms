/* ---------------- HEADER ---------------- */
function Header({ onAdd }) {
  return (
    <div className="header">
      <h1>Student Dashboard</h1>

      <button className="primary-btn" onClick={onAdd}>
        Add New Student
      </button>
    </div>
  );
}

export default Header;