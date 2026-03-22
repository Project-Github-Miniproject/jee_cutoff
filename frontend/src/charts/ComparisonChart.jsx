import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function ComparisonChart({ colleges, branch, category }) {
  if (!colleges || colleges.length === 0 || !branch) return null;

  const cutoffKey = category === "obc" ? "obc_cutoff" : "general_cutoff";

  const data = colleges
    .map((c) => {
      if (!c.branches) return null;
      const br = c.branches.find((b) =>
        b.name.toLowerCase().includes(branch.toLowerCase()),
      );

      if (!br) return null;

      return {
        name: c.college.length > 25 ? c.college.slice(0, 25) + "…" : c.college,
        fullName: c.college,
        cutoff: br[cutoffKey],
        general: br.general_cutoff,
        obc: br.obc_cutoff,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.cutoff - b.cutoff);

  if (data.length === 0) return null;

  return (
    <div className="chart-container">
      <h3 className="chart-title">
        {branch} - Across Colleges ({category === "obc" ? "OBC" : "General"})
      </h3>

      <ResponsiveContainer
        width="100%"
        height={Math.max(300, data.length * 45)}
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
            width={200}
            tick={{ fill: "var(--text-secondary)", fontSize: 11 }}
          />

          <Tooltip
            contentStyle={{
              background: "var(--bg-secondary)",
              border: "1px solid var(--border)",
              borderRadius: 8,
            }}
            labelStyle={{ color: "var(--text-primary)", fontWeight: 600 }}
            formatter={(value) => [value.toLocaleString(), "Cutoff Rank"]}
            labelFormatter={(label, payload) =>
              payload?.[0]?.payload?.fullName || label
            }
          />

          <Legend />

          <Bar
            dataKey="cutoff"
            fill={category === "obc" ? "#10b981" : "#4361ee"}
            radius={[0, 4, 4, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
