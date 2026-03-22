import { useState, useEffect, useMemo } from "react";
import axios from "axios";
import FilterPanel from "../components/FilterPanel";
import CollegeCard from "../components/CollegeCard";
import BranchCutoffChart from "../charts/BranchCutoffChart";

export default function Home() {
  const [colleges, setColleges] = useState([]);
  const [city, setCity] = useState("All");
  const [category, setCategory] = useState("general");
  const [search, setSearch] = useState("");
  const [rank, setRank] = useState("");
  const [sort, setSort] = useState("name");
  const [selectedCollege, setSelectedCollege] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axios
      .get("/api/colleges", {
        params: city !== "All" ? { city } : {},
      })
      .then((res) => {
        setColleges(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [city]);

  const cutoffKey = category === "obc" ? "obc_cutoff" : "general_cutoff";
  const rankNum = rank ? parseInt(rank, 10) : null;

  const filtered = useMemo(() => {
    let list = [...colleges];

    // Filter out colleges without branches data
    list = list.filter(
      (c) => c.branches && Array.isArray(c.branches) && c.branches.length > 0,
    );

    // 🔍 Search filter
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (c) =>
          c.college.toLowerCase().includes(q) ||
          c.city.toLowerCase().includes(q) ||
          (c.branches &&
            c.branches.some((b) => b.name.toLowerCase().includes(q))),
      );
    }

    // 🎯 Rank filter
    if (rankNum && !isNaN(rankNum)) {
      list = list
        .map((c) => ({
          ...c,
          branches:
            (c.branches && c.branches.filter((b) => b[cutoffKey] >= rankNum)) ||
            [],
        }))
        .filter((c) => c.branches.length > 0);
    }

    // 🔃 Sorting
    if (sort === "name") {
      list.sort((a, b) => a.college.localeCompare(b.college));
    } else if (sort === "best") {
      list.sort((a, b) => {
        const aMin =
          a.branches && a.branches.length > 0
            ? Math.min(...a.branches.map((br) => br[cutoffKey]))
            : Infinity;
        const bMin =
          b.branches && b.branches.length > 0
            ? Math.min(...b.branches.map((br) => br[cutoffKey]))
            : Infinity;
        return aMin - bMin;
      });
    } else if (sort === "lowest") {
      list.sort((a, b) => {
        const aMin =
          a.branches && a.branches.length > 0
            ? Math.min(...a.branches.map((br) => br[cutoffKey]))
            : Infinity;
        const bMin =
          b.branches && b.branches.length > 0
            ? Math.min(...b.branches.map((br) => br[cutoffKey]))
            : Infinity;
        return aMin - bMin;
      });
    }

    return list;
  }, [colleges, search, rankNum, cutoffKey, sort]);

  const totalBranches = filtered.reduce(
    (sum, c) => sum + (c.branches ? c.branches.length : 0),
    0,
  );

  return (
    <>
      <h1 className="section-title">
        JEE Mains 2025 – Maharashtra Colleges
        <span className="section-subtitle">Pune • Mumbai • Nagpur</span>
      </h1>

      {/* 📊 Stats */}
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-num">{filtered.length}</div>
          <div className="stat-label">Colleges</div>
        </div>

        <div className="stat-card">
          <div className="stat-num">{totalBranches}</div>
          <div className="stat-label">Branches</div>
        </div>

        <div className="stat-card">
          <div className="stat-num">3</div>
          <div className="stat-label">Cities</div>
        </div>

        {rankNum && (
          <div className="stat-card">
            <div className="stat-num">{rankNum.toLocaleString()}</div>
            <div className="stat-label">Your Rank</div>
          </div>
        )}
      </div>

      {/* 🔧 Filters */}
      <FilterPanel
        city={city}
        setCity={setCity}
        category={category}
        setCategory={setCategory}
        search={search}
        setSearch={setSearch}
        rank={rank}
        setRank={setRank}
        sort={sort}
        setSort={setSort}
      />

      {/* 📦 Content */}
      {loading ? (
        <div className="empty-state">
          <div className="emoji">⏳</div>
          <p>Loading colleges...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="emoji">🔍</div>
          <p>No colleges found matching your criteria.</p>
        </div>
      ) : (
        <>
          <div className="college-grid">
            {filtered.map((college) => (
              <div
                key={college.college}
                onClick={() =>
                  setSelectedCollege(
                    selectedCollege?.college === college.college
                      ? null
                      : college,
                  )
                }
                style={{ cursor: "pointer" }}
              >
                <CollegeCard
                  college={college}
                  category={category}
                  rank={rankNum}
                />
              </div>
            ))}
          </div>

          {selectedCollege && (
            <div style={{ marginTop: 24 }}>
              <BranchCutoffChart
                college={selectedCollege}
                category={category}
              />
            </div>
          )}
        </>
      )}
    </>
  );
}
