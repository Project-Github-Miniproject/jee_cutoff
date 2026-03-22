import SearchBar from './SearchBar';

const CITIES = ['All', 'Pune', 'Mumbai', 'Nagpur'];
const CATEGORIES = ['General', 'OBC'];
const SORTS = [
  { value: 'name', label: 'Name (A-Z)' },
  { value: 'best', label: 'Best College' },
  { value: 'lowest', label: 'Lowest Cutoff' },
];

export default function FilterPanel({
  city,
  setCity,
  category,
  setCategory,
  search,
  setSearch,
  rank,
  setRank,
  sort,
  setSort,
}) {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        {CITIES.map((c) => (
          <button
            key={c}
            className={`filter-btn ${city === c ? 'active' : ''}`}
            onClick={() => setCity(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="filter-group">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={`filter-btn ${
              category === c.toLowerCase() ? 'active' : ''
            }`}
            onClick={() => setCategory(c.toLowerCase())}
          >
            {c}
          </button>
        ))}
      </div>

      <SearchBar value={search} onChange={setSearch} />

      <div className="rank-input-group">
        <label>Rank:</label>
        <input
          type="number"
          placeholder="Enter rank"
          value={rank}
          onChange={(e) => setRank(e.target.value)}
          min="1"
        />
      </div>

      <select
        className="sort-select"
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        {SORTS.map((s) => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </select>
    </div>
  );
}