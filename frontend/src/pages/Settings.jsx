import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useUI } from "../context/UIContext.jsx";
import { apiFetch } from "../services/api.js";
import "../styles/settings.css";

function Settings() {
  const { user, updateSessionUser } = useAuth();
  const { showToast } = useUI();

  const [firstName, setFirstName] = useState(user?.firstName || "");
  const [lastName, setLastName] = useState(user?.lastName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!user?.id) return;
    setSavingProfile(true);
    try {
      const res = await apiFetch(`/users/${user.id}`, {
        method: "PUT",
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
        }),
      });
      updateSessionUser(res.data);
      showToast("Profile updated successfully.");
    } catch (err) {
      console.error("Error updating profile:", err);
      showToast(err.message || "Error updating profile.", "error");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    if (!user?.id || !password.trim()) return;
    setSavingPassword(true);
    try {
      await apiFetch(`/users/${user.id}`, {
        method: "PUT",
        body: JSON.stringify({ password: password.trim() }),
      });
      setPassword("");
      showToast("Password updated successfully.");
    } catch (err) {
      console.error("Error updating password:", err);
      showToast(err.message || "Error updating password.", "error");
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <>
      <div className="settings-banner">
        <div className="settings-banner-data">
          <h2 id="settings-title">Settings</h2>
          <p>Manage your account preferences and security.</p>
        </div>
      </div>

      <div className="settings-grid">
        <form className="settings-card" onSubmit={handleSaveProfile}>
          <h3>Profile Information</h3>
          <div className="settings-form-group">
            <label htmlFor="settings-first-name">First Name</label>
            <input
              id="settings-first-name"
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
          </div>
          <div className="settings-form-group">
            <label htmlFor="settings-last-name">Last Name</label>
            <input
              id="settings-last-name"
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </div>
          <div className="settings-form-group">
            <label htmlFor="settings-email">Email</label>
            <input
              id="settings-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="settings-save-btn"
            disabled={savingProfile}
          >
            {savingProfile ? "Saving..." : "Save Changes"}
          </button>
        </form>

        <form className="settings-card" onSubmit={handleUpdatePassword}>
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="settings-save-btn"
            disabled={savingPassword}
          >
            {savingPassword ? "Updating..." : "Update Password"}
          </button>
        </form>
      </div>
    </>
  );
}

export default Settings;
