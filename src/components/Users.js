import React, { useMemo, useState } from "react";

const USERS = [
  {
    id: 1,
    name: "Adaeze Okafor",
    email: "adaeze.okafor@melite.com",
    role: "Owner",
    plan: "Pro",
    status: "Active",
    lastActive: "2 min ago",
  },
  {
    id: 2,
    name: "Chinedu Nwosu",
    email: "chinedu.nwosu@melite.com",
    role: "Admin",
    plan: "Pro",
    status: "Active",
    lastActive: "18 min ago",
  },
  {
    id: 3,
    name: "Fatima Hassan",
    email: "fatima.hassan@melite.com",
    role: "Manager",
    plan: "Starter",
    status: "Invited",
    lastActive: "—",
  },
  {
    id: 4,
    name: "Tunde Balogun",
    email: "tunde.balogun@melite.com",
    role: "Viewer",
    plan: "Free",
    status: "Suspended",
    lastActive: "3 days ago",
  },
];

function initials(name) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

export default function Users() {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("All");
  const [status, setStatus] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return USERS.filter((u) => {
      const matchesQuery =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q);

      const matchesRole = role === "All" || u.role === role;
      const matchesStatus = status === "All" || u.status === status;

      return matchesQuery && matchesRole && matchesStatus;
    });
  }, [query, role, status]);

  return (
    <div className="users-page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Users</h1>
          <p className="page-subtitle">
            Manage workspace members, roles and recent activity.
          </p>
        </div>

        <div className="page-header-extra">
          <button className="btn-ghost">Export</button>
          <button className="btn-primary-sm">Invite user</button>
        </div>
      </header>

      <section className="users-controls">
        <div className="users-search">
          <span className="users-search-icon">⌕</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or email..."
            className="users-search-input"
          />
        </div>

        <div className="users-filters">
          <label className="filter">
            <span className="filter-label">Role</span>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option>All</option>
              <option>Owner</option>
              <option>Admin</option>
              <option>Manager</option>
              <option>Viewer</option>
            </select>
          </label>

          <label className="filter">
            <span className="filter-label">Status</span>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option>All</option>
              <option>Active</option>
              <option>Invited</option>
              <option>Suspended</option>
            </select>
          </label>
        </div>
      </section>

      <section className="users-panel">
        <div className="users-panel-head">
          <h3 className="panel-title">User list</h3>
          <p className="users-count">{filtered.length} users</p>
        </div>

        <div className="table-wrapper">
          <table className="users-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Plan</th>
                <th>Status</th>
                <th>Last active</th>
                <th className="users-actions-col">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div className="user-cell">
                      <div className="avatar">{initials(u.name)}</div>
                      <div className="user-meta">
                        <div className="user-name">{u.name}</div>
                        <div className="user-email">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>{u.role}</td>
                  <td>{u.plan}</td>
                  <td>
                    <span
                      className={`status-pill status-${u.status.toLowerCase()}`}
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="muted">{u.lastActive}</td>
                  <td className="users-actions-col">
                    <button className="btn-link">View</button>
                    <button className="btn-link danger">Remove</button>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan="6" className="empty-state">
                    No users match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
