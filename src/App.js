import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Overview from "./components/Overview";
import Analytics from "./components/Analytics";
import Sales from "./components/Sales";
import Users from "./components/Users";
import Settings from "./components/Settings";
import "./App.css";

const PAGE_TITLES = {
  overview: "Overview",
  analytics: "Analytics",
  sales: "Sales",
  users: "Users",
  settings: "Settings",
};

const PAGE_SUBTITLES = {
  overview: "Key metrics and recent activity for your platform.",
  analytics: "Traffic, engagement and device metrics.",
  sales: "Revenue performance, orders and top products.",
  users: "Manage workspace members, roles and activity.",
  settings: "Update profile, notifications and billing.",
};

function App() {
  const [activePage, setActivePage] = useState("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleChangePage = (page) => {
    setActivePage(page);
    setMobileMenuOpen(false); // close drawer on navigation (mobile)
  };

  const renderPage = () => {
    switch (activePage) {
      case "analytics":
        return <Analytics />;
      case "sales":
        return <Sales />;
      case "users":
        return <Users />;
      case "settings":
        return <Settings />;
      case "overview":
      default:
        return <Overview />;
    }
  };

  return (
    <div className="app-shell">
      {/* Overlay (mobile) */}
      <div
        className={`backdrop ${mobileMenuOpen ? "show" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Sidebar (desktop + mobile drawer) */}
      <div className={`sidebar-wrap ${mobileMenuOpen ? "mobile-open" : ""}`}>
        <Sidebar activePage={activePage} onChangePage={handleChangePage} />

        {/* Close button only on mobile drawer */}
        <button
          className="sidebar-close"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Close menu"
        >
          ✕
        </button>
      </div>

      <div className="app-main">
        {/* Mobile header */}
        <header className="mobile-header">
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            ☰
          </button>

          <div className="mobile-header-text">
            <h1 className="mobile-title">{PAGE_TITLES[activePage]}</h1>
            <p className="mobile-subtitle">{PAGE_SUBTITLES[activePage]}</p>
          </div>

          <div className="mobile-avatar">M</div>
        </header>

        {/* Desktop header */}
        <header className="topbar">
          <div className="topbar-left">
            <h1 className="topbar-title">{PAGE_TITLES[activePage]}</h1>
            <p className="topbar-subtitle">{PAGE_SUBTITLES[activePage]}</p>
          </div>

          <div className="topbar-right">
            <input
              className="topbar-search"
              placeholder="Search reports, users..."
            />
            <div className="topbar-user">
              <div className="topbar-avatar">M</div>
              <div className="topbar-user-info">
                <span className="topbar-user-name">Marcel Muomelite</span>
                <span className="topbar-user-role">Frontend Developer</span>
              </div>
            </div>
          </div>
        </header>

        <main className="app-content">{renderPage()}</main>
      </div>
    </div>
  );
}

export default App;
