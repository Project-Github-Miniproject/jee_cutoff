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

export default function BranchCutoffChart({ college, category }) {
  if (!college || !college.branches || college.branches.length === 0)
    return null;

  const data = college.branches.map((b) => ({
    name: b.name.length > 20 ? b.name.slice(0, 20) + "…" : b.name,
    fullName: b.name,
    General: b.general_cutoff,
    OBC: b.obc_cutoff,
  }));

  return (
    <div className="chart-container">
      <h3 className="chart-title">Branch-wise Cutoffs - {college.college}</h3>

      <ResponsiveContainer
        width="100%"
        height={Math.max(300, data.length * 50)}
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
            width={160}
            tick={{ fill: "var(--text-secondary)", fontSize: 11 }}
          />

          <Tooltip
            contentStyle={{
              background: "var(--bg-secondary)",
              border: "1px solid var(--border)",
              borderRadius: 8,
            }}
            labelStyle={{ color: "var(--text-primary)", fontWeight: 600 }}
            formatter={(value, name) => [value.toLocaleString(), name]}
            labelFormatter={(label, payload) =>
              payload?.[0]?.payload?.fullName || label
            }
          />

          <Legend />

          {(category === "general" || !category) && (
            <Bar dataKey="General" fill="#4361ee" radius={[0, 4, 4, 0]} />
          )}

          {(category === "obc" || !category) && (
            <Bar dataKey="OBC" fill="#10b981" radius={[0, 4, 4, 0]} />
          )}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
