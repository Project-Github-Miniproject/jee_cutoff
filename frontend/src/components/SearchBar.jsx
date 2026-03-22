export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-box">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        placeholder="Search colleges or branches..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}