import { useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Header from "./Header.jsx";
import SideBar from "./SideBar.jsx";
import DirectorSideBar from "./DirectorSideBar.jsx";
import AdminSideBar from "./AdminSideBar.jsx";

function MainLayout() {
  const { user, token } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const storedToken = localStorage.getItem("token");
  if (!user || !token || !storedToken) {
    return <Navigate to="/login" replace />;
  }

  const roleName = user?.role?.role?.toLowerCase();
  const isAdmin =
    roleName === "admin" || location.pathname.startsWith("/admin");
  const isDirector =
    roleName === "director" || location.pathname.startsWith("/director");

  const renderSidebar = () => {
    if (isAdmin) return <AdminSideBar />;
    if (isDirector) return <DirectorSideBar />;
    return <SideBar />;
  };

  return (
    <>
      <Header onToggleSidebar={() => setSidebarOpen((prev) => !prev)} />
      <div className={`main-layout ${sidebarOpen ? "sidebar-open" : ""}`}>
        {renderSidebar()}
        <main
          className="main-content"
          onClick={() => {
            if (sidebarOpen) setSidebarOpen(false);
          }}
        >
          <Outlet />
        </main>
      </div>
    </>
  );
}

export default MainLayout;
