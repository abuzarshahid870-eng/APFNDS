
import { Bell, UserCircle } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <div>
        <h3>AI-Powered Fake News Detection</h3>
        <p>Verify information before you share it.</p>
      </div>

      <div className="navbar-right">
        <button className="notification-btn">
          <Bell size={20} />
        </button>

        <div className="user-profile">
          <UserCircle size={30} />
          <span>Guest User</span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
