/* ---------------- SEARCH ---------------- */
function SearchInput({ search, setSearch }) {
  return (
    <div className="search-container">
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by name or email..."
      />
    </div>
  );
}

export default SearchInput;