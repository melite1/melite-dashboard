import React from "react";

const kpis = [
  {
    label: "Monthly recurring revenue",
    value: "₦2,430,000",
    note: "+21% vs last month",
  },
  {
    label: "Total orders",
    value: "642",
    note: "+12% vs last month",
  },
  {
    label: "Average order value",
    value: "₦18,900",
    note: "+4.3% vs last month",
  },
  {
    label: "Refund rate",
    value: "1.4%",
    note: "-0.3% vs last month",
  },
];

const topProducts = [
  {
    id: 1,
    name: "Melite Premium",
    category: "Subscription plan",
    revenue: "₦980,000",
    orders: 124,
  },
  {
    id: 2,
    name: "Melite Starter",
    category: "Subscription plan",
    revenue: "₦620,000",
    orders: 208,
  },
  {
    id: 3,
    name: "On-site training",
    category: "Service",
    revenue: "₦430,000",
    orders: 37,
  },
  {
    id: 4,
    name: "Implementation support",
    category: "Service",
    revenue: "₦320,000",
    orders: 19,
  },
];

const recentOrders = [
  {
    id: "#1043",
    customer: "Adaeze Okafor",
    plan: "Melite Premium",
    status: "Paid",
    amount: "₦145,000",
    time: "18 min ago",
  },
  {
    id: "#1042",
    customer: "Chinedu Nwosu",
    plan: "Melite Starter",
    status: "Paid",
    amount: "₦39,900",
    time: "1 hr ago",
  },
  {
    id: "#1041",
    customer: "Fatima Hassan",
    plan: "Implementation support",
    status: "Pending",
    amount: "₦210,000",
    time: "3 hr ago",
  },
  {
    id: "#1040",
    customer: "Tunde Balogun",
    plan: "Melite Premium",
    status: "Refunded",
    amount: "₦145,000",
    time: "Yesterday",
  },
];

function Sales() {
  return (
    <div className="sales-page">
      {/* Header */}
      <header className="page-header">
        <div>
          <h1 className="page-title">Sales</h1>
          <p className="page-subtitle">
            Revenue performance, orders and best-selling products.
          </p>
        </div>
        <div className="page-header-extra">
          <button className="btn-ghost">This month</button>
          <button className="btn-primary-sm">Download CSV</button>
        </div>
      </header>

      {/* KPI cards */}
      <section className="sales-kpis">
        {kpis.map((item) => (
          <article key={item.label} className="sales-kpi-card">
            <p className="sales-kpi-label">{item.label}</p>
            <p className="sales-kpi-value">{item.value}</p>
            <p className="sales-kpi-note">{item.note}</p>
          </article>
        ))}
      </section>

      {/* Tables */}
      <section className="sales-grid">
        {/* Top products */}
        <div className="sales-panel">
          <h3 className="panel-title">Top products</h3>
          <p className="panel-subtitle">
            Snapshot of your best-performing items this month.
          </p>

          <div className="table-wrapper">
            <table className="sales-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Revenue</th>
                  <th>Orders</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((p) => (
                  <tr key={p.id}>
                    <td className="cell-main">
                      <span className="cell-title">{p.name}</span>
                    </td>
                    <td>{p.category}</td>
                    <td>{p.revenue}</td>
                    <td>{p.orders}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent orders */}
        <div className="sales-panel">
          <h3 className="panel-title">Recent orders</h3>
          <p className="panel-subtitle">
            Latest payments and subscription activity.
          </p>

          <div className="table-wrapper">
            <table className="sales-table">
              <thead>
                <tr>
                  <th>Invoice</th>
                  <th>Customer</th>
                  <th>Plan</th>
                  <th>Status</th>
                  <th>Amount</th>
                  <th>When</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((o) => (
                  <tr key={o.id}>
                    <td className="cell-main">
                      <span className="cell-title">{o.id}</span>
                    </td>
                    <td>{o.customer}</td>
                    <td>{o.plan}</td>
                    <td>
                      <span className={`status-pill status-${o.status.toLowerCase()}`}>
                        {o.status}
                      </span>
                    </td>
                    <td>{o.amount}</td>
                    <td>{o.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Sales;
