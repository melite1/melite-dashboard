import React, { useState } from "react";

function Toggle({ checked, onChange, label, desc }) {
  return (
    <div className="toggle-row">
      <div>
        <p className="toggle-label">{label}</p>
        <p className="toggle-desc">{desc}</p>
      </div>

      <button
        type="button"
        className={"toggle" + (checked ? " toggle--on" : "")}
        onClick={() => onChange(!checked)}
        aria-pressed={checked}
      >
        <span className="toggle-knob" />
      </button>
    </div>
  );
}

export default function Settings() {
  const [tab, setTab] = useState("profile");
  const [saved, setSaved] = useState(false);

  // Profile
  const [profile, setProfile] = useState({
    name: "Marcel Muomelite",
    email: "you@example.com",
    company: "Melite",
  });

  // Notifications
  const [notify, setNotify] = useState({
    critical: true,
    weekly: true,
    product: false,
  });

  // Billing
  const billing = {
    plan: "Pro",
    nextInvoice: "₦45,000 on Jan 12",
    card: "**** **** **** 4242",
  };

  const handleSave = () => {
    setSaved(true);
    window.clearTimeout(window.__meliteSaveTimer);
    window.__meliteSaveTimer = window.setTimeout(() => setSaved(false), 1800);
  };

  return (
    <div className="settings-page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">
            Update your profile, notifications and billing preferences.
          </p>
        </div>

        <div className="page-header-extra">
          <button className="btn-ghost" onClick={() => setTab("profile")}>
            Reset view
          </button>
          <button className="btn-primary-sm" onClick={handleSave}>
            Save changes
          </button>
        </div>
      </header>

      {saved && <div className="toast">Saved successfully ✅</div>}

      <div className="settings-shell">
        {/* Tabs */}
        <aside className="settings-tabs">
          <button
            className={"settings-tab" + (tab === "profile" ? " active" : "")}
            onClick={() => setTab("profile")}
          >
            Profile
            <span className="settings-tab-sub">Personal information</span>
          </button>

          <button
            className={
              "settings-tab" + (tab === "notifications" ? " active" : "")
            }
            onClick={() => setTab("notifications")}
          >
            Notifications
            <span className="settings-tab-sub">Alerts & reports</span>
          </button>

          <button
            className={"settings-tab" + (tab === "billing" ? " active" : "")}
            onClick={() => setTab("billing")}
          >
            Billing
            <span className="settings-tab-sub">Plan & invoices</span>
          </button>
        </aside>

        {/* Content */}
        <section className="settings-content">
          {tab === "profile" && (
            <div className="settings-panel">
              <h3 className="panel-title">Profile</h3>
              <p className="panel-subtitle">
                Keep your account details up to date.
              </p>

              <div className="form-grid">
                <label className="field">
                  <span className="field-label">Full name</span>
                  <input
                    value={profile.name}
                    onChange={(e) =>
                      setProfile((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="Your full name"
                  />
                </label>

                <label className="field">
                  <span className="field-label">Email address</span>
                  <input
                    value={profile.email}
                    onChange={(e) =>
                      setProfile((p) => ({ ...p, email: e.target.value }))
                    }
                    placeholder="you@example.com"
                  />
                </label>

                <label className="field">
                  <span className="field-label">Company</span>
                  <input
                    value={profile.company}
                    onChange={(e) =>
                      setProfile((p) => ({ ...p, company: e.target.value }))
                    }
                    placeholder="Company name"
                  />
                </label>
              </div>

              <div className="settings-actions">
                <button className="btn-primary-sm" onClick={handleSave}>
                  Save profile
                </button>
                <button className="btn-ghost">Cancel</button>
              </div>
            </div>
          )}

          {tab === "notifications" && (
            <div className="settings-panel">
              <h3 className="panel-title">Notifications</h3>
              <p className="panel-subtitle">
                Choose what you want to be notified about.
              </p>

              <div className="settings-card">
                <Toggle
                  checked={notify.critical}
                  onChange={(v) => setNotify((n) => ({ ...n, critical: v }))}
                  label="Critical alerts"
                  desc="Get emailed for payment failures and security events."
                />
                <Toggle
                  checked={notify.weekly}
                  onChange={(v) => setNotify((n) => ({ ...n, weekly: v }))}
                  label="Weekly report"
                  desc="A weekly summary of sales, users and activity."
                />
                <Toggle
                  checked={notify.product}
                  onChange={(v) => setNotify((n) => ({ ...n, product: v }))}
                  label="Product updates"
                  desc="Occasional feature updates and improvements."
                />
              </div>

              <div className="settings-actions">
                <button className="btn-primary-sm" onClick={handleSave}>
                  Save notifications
                </button>
                <button className="btn-ghost">Cancel</button>
              </div>
            </div>
          )}

          {tab === "billing" && (
            <div className="settings-panel">
              <h3 className="panel-title">Billing</h3>
              <p className="panel-subtitle">
                Manage your subscription, payment method and invoices.
              </p>

              <div className="billing-grid">
                <div className="billing-card">
                  <p className="billing-label">Current plan</p>
                  <p className="billing-value">{billing.plan}</p>
                  <p className="billing-note">Includes analytics & exports</p>
                </div>

                <div className="billing-card">
                  <p className="billing-label">Next invoice</p>
                  <p className="billing-value">{billing.nextInvoice}</p>
                  <p className="billing-note">Auto-renew enabled</p>
                </div>

                <div className="billing-card">
                  <p className="billing-label">Payment method</p>
                  <p className="billing-value">{billing.card}</p>
                  <p className="billing-note">Visa card</p>
                </div>
              </div>

              <div className="settings-actions">
                <button className="btn-primary-sm">Manage billing</button>
                <button className="btn-ghost">View invoices</button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
