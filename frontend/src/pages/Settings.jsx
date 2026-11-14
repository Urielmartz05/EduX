import "../styles/settings.css";

function Settings() {
  return (
    <>
      {/* ==================== BANNER SECTION ==================== */}
      <div className="settings-banner">
            <div className="settings-banner-data">
              <h2 id="settings-title">Settings</h2>
              <p>Manage your account preferences and security.</p>
            </div>
          </div>

          {/* ==================== SETTINGS SECTIONS ==================== */}
          <div className="settings-grid">
            {/* Profile Card */}
            <div className="settings-card">
              <h3>Profile Information</h3>
              <div className="settings-form-group">
                <label htmlFor="settings-name">Full Name</label>
                <input
                  id="settings-name"
                  type="text"
                  defaultValue="Student Name"
                />
              </div>
              <div className="settings-form-group">
                <label htmlFor="settings-email">Email</label>
                <input
                  id="settings-email"
                  type="email"
                  defaultValue="student@edux.edu"
                />
              </div>
              <button type="button" className="settings-save-btn">
                Save Changes
              </button>
            </div>

            {/* Preferences & Security Card */}
            <div className="settings-card">
              <h3>Preferences</h3>
              <div className="settings-option-row">
                <div>
                  <strong>Email Notifications</strong>
                  <p>Receive reminders for upcoming due dates.</p>
                </div>
                <input type="checkbox" defaultChecked />
              </div>

              <div className="settings-option-row">
                <div>
                  <strong>Course Announcements</strong>
                  <p>Get notified when a teacher posts an update.</p>
                </div>
                <input type="checkbox" defaultChecked />
              </div>

              <div className="settings-divider" />

              <h3>Security</h3>
              <div className="settings-form-group">
                <label htmlFor="settings-password">New Password</label>
                <input
                  id="settings-password"
                  type="password"
                  placeholder="Enter new password"
                />
              </div>
              <button type="button" className="settings-save-btn">
                Update Password
              </button>
            </div>
          </div>
    </>
  );
}

export default Settings;
