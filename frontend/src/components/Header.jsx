import "../styles/header.css";
import { IoIosNotifications } from "react-icons/io";

function Header() {
  return (
    <header>
      <div className="header-logo">
        <h1>
          School<span className="header-logo-accent">X</span>
        </h1>
      </div>

      <div className="header-options">
        <button
          type="button"
          className="header-icon-btn"
          aria-label="Notifications"
        >
          <IoIosNotifications />
        </button>
      </div>
    </header>
  );
}

export default Header;
