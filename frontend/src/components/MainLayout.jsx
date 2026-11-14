import { Outlet } from "react-router-dom";
import Header from "./Header.jsx";
import SideBar from "./SideBar.jsx";

function MainLayout() {
  return (
    <>
      <Header />
      <div className="main-layout">
        <SideBar />
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </>
  );
}

export default MainLayout;
