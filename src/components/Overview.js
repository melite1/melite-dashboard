import RevenueChart from "./RevenueChart";

const stats = [
  { label: "Total revenue", value: "₦3,400,000", note: "+18% vs last month" },
  { label: "Active users", value: "1,245", note: "+6% this week" },
  { label: "New orders", value: "328", note: "24 awaiting fulfillment" },
  { label: "Conversion rate", value: "3.8%", note: "+0.6% improvement" },
];

const recent = [
  { id: 1, name: "New subscription", type: "Plan upgrade", time: "5 min ago" },
  { id: 2, name: "Payment received", type: "Invoice #1043", time: "18 min ago" },
  { id: 3, name: "New user", type: "Registered account", time: "32 min ago" },
  { id: 4, name: "Support ticket", type: "Priority", time: "1 hr ago" },
];

function Overview() {
  return (
    <div className="overview">

      <section className="overview-grid">
        {stats.map((item) => (
          <article key={item.label} className="overview-card">
            <p className="overview-card-label">{item.label}</p>
            <p className="overview-card-value">{item.value}</p>
            <p className="overview-card-note">{item.note}</p>
          </article>
        ))}
      </section>

      <section className="overview-layout">

        {/* Revenue panel */}
        <div className="overview-panel">
          <h3 className="panel-title">Revenue trend</h3>
          <p className="panel-subtitle">
            Monthly revenue over the last 6 months (demo data).
          </p>

          <RevenueChart />
        </div>

        {/* Recent activity */}
        <div className="overview-panel">
          <h2 className="overview-panel-title">Recent activity</h2>
          <ul className="overview-list">
            {recent.map((item) => (
              <li key={item.id} className="overview-list-item">
                <div>
                  <p className="overview-list-name">{item.name}</p>
                  <p className="overview-list-type">{item.type}</p>
                </div>
                <p className="overview-list-time">{item.time}</p>
              </li>
            ))}
          </ul>
        </div>

      </section>

    </div>
  );
}

export default Overview;
