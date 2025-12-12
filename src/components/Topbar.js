function Topbar() {
  return (
    <div className="topbar">
      <div>
        <h1 className="topbar-title">Overview</h1>
        <p className="topbar-subtitle">
          Key metrics and recent activity for your platform.
        </p>
      </div>

      <div className="topbar-right">
        <input
          type="search"
          placeholder="Search reports, users..."
          className="topbar-search"
        />

        <div className="topbar-profile">
          <span className="topbar-avatar">M</span>
          <div className="topbar-profile-info">
            <span className="topbar-profile-name">Marcel Muomelite</span>
            <span className="topbar-profile-role">Frontend Developer</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Topbar;
