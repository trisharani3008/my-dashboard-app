import React from "react";
import "./DashboardFlex.css";

const icons = {
  home: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="#aaa">
      <path d="M3 12l9-9 9 9v9a2 2 0 0 1-2 2h-4v-6H9v6H5a2 2 0 0 1-2-2z" />
    </svg>
  ),
  target: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="#aaa">
      <circle cx="12" cy="12" r="10" stroke="#aaa" strokeWidth="2" fill="none" />
      <circle cx="12" cy="12" r="6" stroke="#aaa" strokeWidth="2" fill="none" />
      <circle cx="12" cy="12" r="2" fill="#aaa" />
    </svg>
  ),
  search: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="#aaa">
      <circle cx="11" cy="11" r="7" stroke="#aaa" strokeWidth="2" fill="none" />
      <line x1="20" y1="20" x2="15" y2="15" stroke="#aaa" strokeWidth="2" />
    </svg>
  ),
  user: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="#aaa">
      <circle cx="12" cy="7" r="4" />
      <path d="M5 21v-2a7 7 0 0 1 14 0v2" stroke="#aaa" strokeWidth="2" fill="none" />
    </svg>
  ),
  bell: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="#aaa">
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" stroke="#aaa" strokeWidth="2" fill="none" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="#aaa" strokeWidth="2" />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="#c4b4f4">
      <polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9" />
    </svg>
  ),
};

export default function DashboardFlex() {
  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        {Object.values(icons).map((icon, idx) => (
          <div className={"sidebar-icon" + (idx === 5 ? " active" : "")} key={idx}>
            {icon}
          </div>
        ))}
      </aside>

      <main className="dashboard-main">
        <div className="grid">
          <section className="card mentor-card">
            <div className="card-icon">{icons.user}</div>
            <h3>MENTOR MODE</h3>
            <p>Guidance & coaching</p>
          </section>

          <section className="card confidence-card">
            <h3>CONFIDENCE BOOSTING</h3>
            <div className="cb-content">
              <div className="emoji">😊</div>
              <div className="cb-text">
                <strong>Believe in yourself!</strong>
                <div className="progress-bar primary"></div>
                <div className="progress-bar secondary"></div>
              </div>
              <span className="percent">%</span>
            </div>
          </section>

          <section className="card creativity-card">
            <div className="card-icon">{icons.bell}</div>
            <h3>CREATIVITY IMPROVEMENT</h3>
          </section>

          <section className="card resume-card">
            <div className="card-icon">{icons.star}</div>
            <h3>RESUME AUTO-BUILDER</h3>
          </section>

          <section className="card dream-card">
            <h3>DREAM TRACKER</h3>
            <div className="dream-progress"></div>
          </section>

          <section className="card mental-card">
            <h3>MENTAL ASSISTANCE NUDGES</h3>
            <button>Take a deep breath</button>
          </section>
        </div>
      </main>
    </div>
  );
}
