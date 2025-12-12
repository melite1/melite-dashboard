import React, { useEffect } from "react";
import "./Sidebar.css";

const navItems = [
  { id: "overview", label: "Overview" },
  { id: "analytics", label: "Analytics" },
  { id: "sales", label: "Sales" },
  { id: "users", label: "Users" },
  { id: "settings", label: "Settings" },
];

function Sidebar({
  activePage,
  onChangePage,
  mobileOpen = false,
  onClose = () => {},
  isMobile = false,
}) {
  useEffect(() => {
    if (!isMobile) return;

    if (mobileOpen) document.body.classList.add("no-scroll");
    else document.body.classList.remove("no-scroll");

    return () => document.body.classList.remove("no-scroll");
  }, [mobileOpen, isMobile]);

  const handleNav = (id) => {
    onChangePage(id);
    if (isMobile) onClose();
  };

  return (
    <aside className={"sidebar" + (mobileOpen ? " sidebar--open" : "")}>
      {/* ✅ close button INSIDE sidebar so we can position it properly */}
      {isMobile && (
        <button className="sidebar-close" onClick={onClose} aria-label="Close">
          ✕
        </button>
      )}

      {/* ✅ PROFILE TOP */}
      <div className="sidebar-profile">
        <img
          src={process.env.PUBLIC_URL + "/avatar.jpg"}
          alt="Marcel Muomelite"
          className="sidebar-avatar"
          onError={(e) => {
            e.currentTarget.style.display = "none";
            e.currentTarget.parentElement
              .querySelector(".sidebar-avatar-fallback")
              ?.classList.add("show");
          }}
        />

        {/* fallback if image fails */}
        <div className="sidebar-avatar-fallback">M</div>

        <div className="sidebar-name">Marcel Muomelite</div>
        <div className="sidebar-role">Frontend Developer</div>
      </div>

      <div className="sidebar-divider" />

      {/* ✅ NAV UNDER PROFILE */}
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={
              "sidebar-link" +
              (activePage === item.id ? " sidebar-link--active" : "")
            }
            onClick={() => handleNav(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* ✅ FOOTER BOTTOM */}
      <div className="sidebar-footer">
        <p className="sidebar-footer-label">Signed in as</p>
        <p className="sidebar-footer-name">Marcel</p>
      </div>
    </aside>
  );
}

export default Sidebar;
