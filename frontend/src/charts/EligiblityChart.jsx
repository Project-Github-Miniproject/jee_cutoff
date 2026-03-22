import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from "recharts";

export default function EligibilityChart({ results, rank, category }) {
  if (!results || results.length === 0) return null;

  const cutoffKey = category === "obc" ? "obc_cutoff" : "general_cutoff";

  const data = results
    .slice(0, 15)
    .map((college) => {
      if (!college.branches || college.branches.length === 0) {
        return null;
      }
      const bestBranch = college.branches.reduce(
        (best, b) => (b[cutoffKey] < best[cutoffKey] ? b : best),
        college.branches[0],
      );

      return {
        name:
          college.college.length > 28
            ? college.college.slice(0, 28) + "…"
            : college.college,
        fullName: college.college,
        bestCutoff: bestBranch[cutoffKey],
        branch: bestBranch.name,
        eligible: college.branches.length,
      };
    })
    .filter((d) => d !== null);

  return (
    <div className="chart-container">
      <h3 className="chart-title">
        Top Eligible Colleges - Best Branch Cutoff (
        {category === "obc" ? "OBC" : "General"})
      </h3>

      <ResponsiveContainer
        width="100%"
        height={Math.max(350, data.length * 40)}
      >
        <BarChart
          data={data}
          layout="vertical"
          margin={{ left: 20, right: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />

          <XAxis
            type="number"
            tick={{ fill: "var(--text-secondary)", fontSize: 12 }}
          />

          <YAxis
            dataKey="name"
            type="category"
            width={220}
            tick={{ fill: "var(--text-secondary)", fontSize: 11 }}
          />

          <Tooltip
            contentStyle={{
              background: "var(--bg-secondary)",
              border: "1px solid var(--border)",
              borderRadius: 8,
            }}
            labelStyle={{ color: "var(--text-primary)", fontWeight: 600 }}
            formatter={(value, name, props) => {
              const item = props.payload;
              return [
                `${value.toLocaleString()} (${item.branch})`,
                "Best Branch Cutoff",
              ];
            }}
            labelFormatter={(label, payload) =>
              payload?.[0]?.payload?.fullName || label
            }
          />

          {rank && (
            <ReferenceLine
              x={rank}
              stroke="#ef4444"
              strokeDasharray="5 5"
              label={{
                value: `Your Rank: ${rank}`,
                fill: "#ef4444",
                fontSize: 12,
              }}
            />
          )}

          <Bar dataKey="bestCutoff" radius={[0, 4, 4, 0]}>
            {data.map((entry, idx) => (
              <Cell
                key={idx}
                fill={entry.bestCutoff >= rank ? "#10b981" : "#f59e0b"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
