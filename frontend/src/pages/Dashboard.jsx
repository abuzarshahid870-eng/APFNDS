
import { Link } from "react-router-dom";
import {
  Search,
  ShieldCheck,
  AlertTriangle,
  Activity
} from "lucide-react";

function Dashboard() {
  return (
    <div className="dashboard">

      <div className="welcome-section">
        <div>
          <h1>Welcome to SachCheck</h1>
          <p>
            Detect fake news and misinformation before sharing.
          </p>
        </div>

        <Link to="/check-news" className="primary-btn">
          <Search size={18} />
          Check News
        </Link>
      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-icon blue">
            <Activity size={24} />
          </div>
          <h3>Total News Checks</h3>
          <h2>0</h2>
          <p>All verification attempts</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <ShieldCheck size={24} />
          </div>
          <h3>Real News</h3>
          <h2>0</h2>
          <p>Verified as real by the rules</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon red">
            <AlertTriangle size={24} />
          </div>
          <h3>Fake News</h3>
          <h2>0</h2>
          <p>Flagged by the rules</p>
        </div>

      </div>

      <div className="dashboard-content">

        <div className="activity-card">
          <h2>Recent Activity</h2>

          <div className="empty-state">
            <Search size={35} />
            <h3>No news checks yet</h3>
            <p>
              Start checking news to see your activity here.
            </p>
            <Link to="/check-news" className="secondary-btn">
              Check Your First News
            </Link>
          </div>
        </div>

        <div className="info-card">
          <ShieldCheck size={35} />
          <h2>Stay Informed</h2>
          <p>
            SachCheck helps users identify potentially
            misleading information using news analysis.
          </p>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;
