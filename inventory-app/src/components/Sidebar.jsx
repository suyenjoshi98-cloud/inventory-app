import { useNavigate, useLocation } from "react-router-dom";
import { navSections, accountItems } from "../data/dashboardData";

export default function Sidebar({ isOpen }) {
  const navigate = useNavigate();
  const location = useLocation();

  if (!isOpen) return null;

  return (
    <aside className="w-56 bg-white border-r border-gray-100 flex flex-col py-5 shrink-0 overflow-y-auto">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 pb-5 shrink-0">
        <div className="w-9 h-9 bg-[#e8533a] rounded-lg flex items-center justify-center shrink-0">
          <span className="text-white font-bold text-base font-sora">In</span>
        </div>
        <div>
          <p className="font-bold text-sm text-gray-900 font-sora">InApp</p>
          <p className="text-[10px] text-gray-400">Inventory App</p>
        </div>
      </div>

      <div className="px-3 flex flex-col gap-1">
        {navSections.map((section) => (
          <div key={section.title} className="mb-1">
            <p className="text-[10px] font-semibold text-gray-300 uppercase tracking-widest px-2 py-2">
              {section.title}
            </p>
            {section.items.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.label}
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm mb-0.5 cursor-pointer transition-colors
                    ${
                      isActive
                        ? "bg-orange-50 text-[#e8533a] font-semibold"
                        : "text-gray-500 hover:bg-gray-50 font-normal"
                    }`}
                >
                  <span className="text-base">{item.icon}</span>
                  {item.label}
                </button>
              );
            })}
          </div>
        ))}

        {/* Account */}
        <div>
          <p className="text-[10px] font-semibold text-gray-300 uppercase tracking-widest px-2 py-2">
            Account
          </p>
          {accountItems.map((item) => (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-500 hover:bg-gray-50 mb-0.5 cursor-pointer transition-colors"
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
