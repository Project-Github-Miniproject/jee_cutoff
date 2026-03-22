export default function CompareModal({ colleges, onClose }) {
  if (!colleges || colleges.length < 2) return null;

  const allBranches = new Set();
  colleges.forEach(
    (c) => c.branches && c.branches.forEach((b) => allBranches.add(b.name)),
  );
  const branchList = [...allBranches].sort();

  return (
    <div className="chart-container" style={{ overflow: "auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <h3 className="chart-title">Side-by-Side Comparison</h3>

        {onClose && (
          <button className="filter-btn" onClick={onClose}>
            Close
          </button>
        )}
      </div>

      <table className="branch-table">
        <thead>
          <tr>
            <th>Branch</th>
            {colleges.map((c) => (
              <th key={c.college} colSpan={2} style={{ textAlign: "center" }}>
                {c.college.length > 30
                  ? c.college.slice(0, 30) + "..."
                  : c.college}
              </th>
            ))}
          </tr>

          <tr>
            <th></th>
            {colleges.map((c) => (
              <>
                <th
                  key={c.college + "gen"}
                  style={{ color: "var(--accent)", fontSize: "0.7rem" }}
                >
                  GEN
                </th>
                <th
                  key={c.college + "obc"}
                  style={{ color: "var(--green)", fontSize: "0.7rem" }}
                >
                  OBC
                </th>
              </>
            ))}
          </tr>
        </thead>

        <tbody>
          {branchList.map((branch) => (
            <tr key={branch}>
              <td>{branch}</td>

              {colleges.map((c) => {
                const br =
                  c.branches && c.branches.find((b) => b.name === branch);

                return (
                  <>
                    <td
                      key={c.college + branch + "gen"}
                      className="cutoff-val cutoff-gen"
                    >
                      {br ? br.general_cutoff.toLocaleString() : "-"}
                    </td>

                    <td
                      key={c.college + branch + "obc"}
                      className="cutoff-val cutoff-obc"
                    >
                      {br ? br.obc_cutoff.toLocaleString() : "-"}
                    </td>
                  </>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
