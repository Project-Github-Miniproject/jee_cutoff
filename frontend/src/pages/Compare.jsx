import { useState, useEffect } from 'react';
import axios from 'axios';
import CompareModal from '../components/CompareModal';
import ComparisonChart from '../charts/ComparisonChart';

export default function Compare() {
  const [colleges, setColleges] = useState([]);
  const [branches, setBranches] = useState([]);
  const [selected, setSelected] = useState(['', '']);
  const [branch, setBranch] = useState('');
  const [category, setCategory] = useState('general');

  useEffect(() => {
    Promise.all([
      axios.get('/api/colleges'),
      axios.get('/api/branches'),
    ]).then(([colRes, brRes]) => {
      setColleges(colRes.data);
      setBranches(brRes.data);
    });
  }, []);

  const selectedColleges = selected
    .filter(Boolean)
    .map((name) => colleges.find((c) => c.college === name))
    .filter(Boolean);

  const handleSelect = (idx, value) => {
    const next = [...selected];
    next[idx] = value;
    setSelected(next);
  };

  const addSlot = () => {
    if (selected.length < 4) setSelected([...selected, '']);
  };

  const removeSlot = (idx) => {
    if (selected.length > 2) {
      setSelected(selected.filter((_, i) => i !== idx));
    }
  };

  return (
    <>
      <h1 className="section-title">📊 Compare Colleges</h1>
      <p
        style={{
          color: 'var(--text-secondary)',
          marginBottom: 20,
          fontSize: '0.9rem',
        }}
      >
        Select colleges to compare side-by-side. Choose a branch to see a
        cross-college chart.
      </p>

      <div className="compare-selector">
        {selected.map((val, idx) => (
          <div
            key={idx}
            style={{ display: 'flex', gap: 6, alignItems: 'center' }}
          >
            <select
              value={val}
              onChange={(e) => handleSelect(idx, e.target.value)}
            >
              <option value="">Select College {idx + 1}</option>
              {colleges.map((c) => (
                <option key={c.college} value={c.college}>
                  {c.college}
                </option>
              ))}
            </select>

            {selected.length > 2 && (
              <button
                className="filter-btn"
                onClick={() => removeSlot(idx)}
                style={{ padding: '6px 10px' }}
              >
                ✕
              </button>
            )}
          </div>
        ))}

        {selected.length < 4 && (
          <button className="filter-btn" onClick={addSlot}>
            + Add College
          </button>
        )}
      </div>

      <div className="compare-selector" style={{ marginBottom: 24 }}>
        <div
          className="form-group"
          style={{ display: 'flex', flexDirection: 'column', gap: 6 }}
        >
          <label
            style={{
              fontSize: '0.85rem',
              fontWeight: 600,
              color: 'var(--text-secondary)',
            }}
          >
            Branch for Chart
          </label>

          <select
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            style={{
              padding: '10px 16px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border)',
              background: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              fontSize: '0.9rem',
              minWidth: 280,
            }}
          >
            <option value="">Select Branch</option>
            {branches.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group" style={{ alignSelf: 'flex-end' }}>
          {['general', 'obc'].map((c) => (
            <button
              key={c}
              className={`filter-btn ${category === c ? 'active' : ''}`}
              onClick={() => setCategory(c)}
            >
              {c === 'obc' ? 'OBC' : 'General'}
            </button>
          ))}
        </div>
      </div>

      {selectedColleges.length >= 2 && (
        <CompareModal colleges={selectedColleges} />
      )}

      {branch && colleges.length > 0 && (
        <ComparisonChart
          colleges={colleges}
          branch={branch}
          category={category}
        />
      )}

      {selectedColleges.length < 2 && branch && (
        <div className="empty-state">
          <div className="emoji">📊</div>
          <p>Select at least 2 colleges or a branch to start comparing</p>
        </div>
      )}
    </>
  );
}