

import { useState } from "react";
import { useNavigate } from "react-router-dom";

const pages = ["Dashboard", "Inventory", "Reports", "Docs"];

export default function Topbar({ onToggleSidebar }) {
  const [activePage, setActivePage] = useState("Dashboard");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <header className="bg-white border-b border-gray-100 h-15 flex items-center justify-between px-7 shrink-0 gap-6">
      {/* Toggle */}
      <button
        onClick={onToggleSidebar}
        className="border border-gray-200 rounded-lg w-9 h-9 flex items-center justify-center text-gray-500 cursor-pointer hover:bg-gray-50 transition-colors shrink-0"
      >
        ☰
      </button>

      {/* Nav links */}
      <nav className="flex items-center gap-1 flex-1">
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => setActivePage(page)}
            className={`px-4 py-2 rounded-lg text-sm font-dm cursor-pointer transition-all border-b-2
              ${
                activePage === page
                  ? "text-[#e8533a] font-semibold border-[#e8533a]"
                  : "text-gray-500 font-normal border-transparent hover:text-gray-700"
              }`}
          >
            {page}
          </button>
        ))}
      </nav>

      {/* Right — search + bell + avatar */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Search */}
        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
          <span className="text-sm text-gray-400">🔍</span>
          <input
            placeholder="Search..."
            className="bg-transparent outline-none text-sm text-gray-700 w-32 font-dm placeholder-gray-400"
          />
        </div>

        {/* Bell */}
        <div className="relative cursor-pointer">
          <span className="text-xl">🔔</span>
          <span className="absolute -top-1 -right-1 bg-[#e8533a] text-white rounded-full w-4 h-4 text-[10px] flex items-center justify-center font-bold">
            2
          </span>
        </div>

        {/* Avatar — click to logout */}
        <div
          onClick={handleLogout}
          title="Logout"
          className="w-9 h-9 rounded-full bg-gradient-to-br from-[#e8533a] to-amber-400 cursor-pointer shrink-0 hover:opacity-80 transition-opacity"
        />
      </div>
    </header>
  );
}
