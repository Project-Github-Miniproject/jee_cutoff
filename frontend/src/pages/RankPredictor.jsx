import { useState } from 'react';
import axios from 'axios';
import CollegeCard from '../components/CollegeCard';
import EligibilityChart from '../charts/EligibilityChart';

const CITIES = ['All', 'Pune', 'Mumbai', 'Nagpur'];

const CATEGORIES = [
  { value: 'general', label: 'General (CRL)' },
  { value: 'obc', label: 'OBC-NCL' },
];

export default function RankPredictor() {
  const [rank, setRank] = useState('');
  const [category, setCategory] = useState('general');
  const [city, setCity] = useState('All');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = (e) => {
    e.preventDefault();

    const r = parseInt(rank, 10);
    if (!r || isNaN(r) || r < 1) return;

    setLoading(true);

    axios
      .get('/api/filter', {
        params: {
          rank: r,
          category,
          ...(city !== 'All' ? { city } : {}),
        },
      })
      .then((res) => {
        setResults(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  const totalBranches = results
    ? results.results.reduce((sum, c) => sum + c.branches.length, 0)
    : 0;

  return (
    <>
      <h1 className="section-title">🎯 Rank Predictor</h1>

      <p
        style={{
          color: 'var(--text-secondary)',
          marginBottom: 20,
          fontSize: '0.9rem',
        }}
      >
        Enter your JEE Mains rank to see all eligible colleges and branches in Maharashtra.
      </p>

      <form className="predictor-form" onSubmit={handlePredict}>
        <div className="form-group">
          <label>Your JEE Mains Rank</label>
          <input
            type="number"
            placeholder="e.g. 25000"
            value={rank}
            onChange={(e) => setRank(e.target.value)}
            min="1"
            required
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>City</label>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="btn-predict"
          disabled={loading}
        >
          {loading ? 'Searching…' : 'Find Colleges'}
        </button>
      </form>

      {/* ✅ Results */}
      {results && (
        <>
          <div className="results-summary fade-in">
            <div className="big-num">{results.totalColleges}</div>

            <p style={{ color: 'var(--text-secondary)' }}>
              Eligible colleges with <strong>{totalBranches}</strong> branches
              for rank{' '}
              <strong>{parseInt(rank).toLocaleString()}</strong>{' '}
              ({category === 'obc' ? 'OBC-NCL' : 'General'})
            </p>
          </div>

          <EligibilityChart
            results={results.results}
            rank={parseInt(rank)}
            category={category}
          />

          {results.results.length === 0 ? (
            <div className="empty-state">
              <div className="emoji">😕</div>
              <p>No colleges found for this rank. Try a different rank or category.</p>
            </div>
          ) : (
            <div className="college-grid">
              {results.results.map((college) => (
                <CollegeCard
                  key={college.college}
                  college={college}
                  category={category}
                  rank={parseInt(rank)}
                />
              ))}
            </div>
          )}
        </>
      )}

      {!results && !loading && (
        <div className="empty-state">
          <div className="emoji">👆</div>
          <p>Enter your rank above to discover eligible colleges</p>
        </div>
      )}
    </>
  );
}