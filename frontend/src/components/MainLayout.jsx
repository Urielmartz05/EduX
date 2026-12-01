import { useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Header from "./Header.jsx";
import SideBar from "./SideBar.jsx";
import DirectorSideBar from "./DirectorSideBar.jsx";
import AdminSideBar from "./AdminSideBar.jsx";

function getDashboardPath(roleName) {
  if (roleName === "teacher") return "/teacher/dashboard";
  if (roleName === "director") return "/director/dashboard";
  if (roleName === "admin") return "/admin/dashboard";
  return "/dashboard";
}

function getRouteRole(pathname) {
  if (pathname.startsWith("/admin")) return "admin";
  if (pathname.startsWith("/director")) return "director";
  if (pathname.startsWith("/teacher")) return "teacher";
  if (pathname === "/settings") return "shared";
  return "student";
}

function MainLayout() {
  const { user, token } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const storedToken = localStorage.getItem("token");
  if (!user || !token || !storedToken) {
    return <Navigate to="/login" replace />;
  }

  const roleName = user?.role?.role?.toLowerCase() || "student";
  const routeRole = getRouteRole(location.pathname);

  if (routeRole !== "shared" && routeRole !== roleName) {
    return <Navigate to={getDashboardPath(roleName)} replace />;
  }

  const isAdmin = roleName === "admin";
  const isDirector = roleName === "director";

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
