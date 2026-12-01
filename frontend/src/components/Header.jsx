import "../styles/header.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoIosNotifications } from "react-icons/io";
import { FaBars, FaSignOutAlt } from "react-icons/fa";
import { useAuth } from "../context/AuthContext.jsx";
import { apiFetch } from "../services/api.js";

function Header({ onToggleSidebar }) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [showNotifications, setShowNotifications] = useState(false);
  const [announcements, setAnnouncements] = useState([]);
  const [loadingNotes, setLoadingNotes] = useState(false);

  const handleToggleNotifications = async () => {
    const nextOpen = !showNotifications;
    setShowNotifications(nextOpen);
    if (nextOpen) {
      setLoadingNotes(true);
      try {
        const res = await apiFetch("/announcements", { method: "GET" });
        setAnnouncements((res.data || []).slice(0, 5));
      } catch (err) {
        console.error("Error fetching notifications:", err);
      } finally {
        setLoadingNotes(false);
      }
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/", { replace: true });
  };

  return (
    <header className="app-header">
      <div className="header-logo">
        <button
          type="button"
          className="header-icon-btn header-menu-btn"
          aria-label="Toggle Menu"
          onClick={onToggleSidebar}
        >
          <FaBars />
        </button>
        <h1>
          School<span className="header-logo-accent">X</span>
        </h1>
      </div>

      <div className="header-options">
        <div className="header-notifications-wrap">
          <button
            type="button"
            className="header-icon-btn"
            aria-label="Notifications"
            onClick={handleToggleNotifications}
          >
            <IoIosNotifications />
          </button>

          {showNotifications && (
            <div className="header-notifications-dropdown">
              <div className="header-notifications-title">
                Recent Announcements
              </div>
              <div className="header-notifications-list">
                {loadingNotes ? (
                  <p className="teacher-student-meta">Loading...</p>
                ) : announcements.length > 0 ? (
                  announcements.map((item) => (
                    <div key={item.id} className="header-notification-item">
                      <strong>{item.title}</strong>
                      <p>{item.message}</p>
                    </div>
                  ))
                ) : (
                  <p className="teacher-student-meta">No recent notifications.</p>
                )}
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          className="header-logout-btn"
          onClick={handleLogout}
          aria-label="Logout"
        >
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
}

export default Header;
