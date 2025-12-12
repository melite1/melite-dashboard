import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const usersGrowth = [
  { month: "Jan", users: 820 },
  { month: "Feb", users: 1040 },
  { month: "Mar", users: 1290 },
  { month: "Apr", users: 1510 },
  { month: "May", users: 1760 },
  { month: "Jun", users: 1940 },
];

const deviceBreakdown = [
  { name: "Desktop", value: 56 },
  { name: "Mobile", value: 32 },
  { name: "Tablet", value: 12 },
];

const COLORS = ["#0ea5e9", "#22c55e", "#f97316"];

const kpis = [
  { label: "Total visits", value: "48,920", note: "+14% vs last month" },
  { label: "Unique users", value: "19,340", note: "+8% vs last month" },
  { label: "Avg. session duration", value: "4m 26s", note: "+0.7m improvement" },
  { label: "Bounce rate", value: "37%", note: "-3.2% vs last month" },
];

function Analytics() {
  return (
    <div className="analytics-page">
      {/* Header */}
      <header className="page-header">
        <div>
          <h1 className="page-title">Analytics</h1>
          <p className="page-subtitle">
            Traffic, engagement and device metrics for your platform.
          </p>
        </div>
        <div className="page-header-extra">
          <button className="btn-ghost">Last 30 days</button>
          <button className="btn-primary-sm">Export report</button>
        </div>
      </header>

      {/* KPI cards */}
      <section className="analytics-kpis">
        {kpis.map((item) => (
          <article key={item.label} className="analytics-kpi-card">
            <p className="analytics-kpi-label">{item.label}</p>
            <p className="analytics-kpi-value">{item.value}</p>
            <p className="analytics-kpi-note">{item.note}</p>
          </article>
        ))}
      </section>

      {/* Charts layout */}
      <section className="analytics-grid">
        {/* Users growth chart */}
        <div className="analytics-panel">
          <h3 className="panel-title">Users growth</h3>
          <p className="panel-subtitle">
            Monthly active users over the last 6 months (demo data).
          </p>

          <div className="panel-chart">
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={usersGrowth} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0" }}
                  labelStyle={{ fontWeight: 600 }}
                />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="#0ea5e9"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Device breakdown chart */}
        <div className="analytics-panel">
          <h3 className="panel-title">Device breakdown</h3>
          <p className="panel-subtitle">
            Distribution of sessions by device type (sample metrics).
          </p>

          <div className="panel-chart panel-chart-center">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={deviceBreakdown}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                >
                  {deviceBreakdown.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0" }}
                />
                <Legend verticalAlign="bottom" height={24} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Analytics;
