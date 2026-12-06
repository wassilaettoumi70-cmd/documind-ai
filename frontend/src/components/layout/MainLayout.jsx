import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { ProjectsProvider } from "../../context/ProjectsContext";

function MainLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <ProjectsProvider>
      <div className="flex min-h-screen">
        {/* Sidebar f l-kompiyoutr */}
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        {/* Sidebar f tilifon (drawer) */}
        {menuOpen && (
          <div className="fixed inset-0 z-40 flex lg:hidden">
            <div
              className="w-80 max-w-[85%] bg-white"
              onClick={(e) => {
                if (e.target.closest("a")) setMenuOpen(false);
              }}
            >
              <Sidebar />
            </div>
            <div className="flex-1 bg-black/40" onClick={() => setMenuOpen(false)} />
          </div>
        )}

        <div className="flex-1 min-w-0 flex flex-col">
          <Topbar onMenuClick={() => setMenuOpen(true)} />
          <main className="p-5 md:p-12">
            <Outlet />
          </main>
        </div>
      </div>
    </ProjectsProvider>
  );
}

export default MainLayout;