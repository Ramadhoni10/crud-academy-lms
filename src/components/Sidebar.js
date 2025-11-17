import React from "react";
import { Menu, X, LogOut } from "lucide-react";

const Sidebar = ({
  sidebarOpen,
  setSidebarOpen,
  menuItems,
  setCurrentPage,
  theme,
  portalName,
}) => {
  return (
    <div
      className={`${
        sidebarOpen ? "w-64" : "w-20"
      } bg-white shadow-xl transition-all duration-300`}
    >
      <div className={`p-6 border-b border-gray-200 bg-gradient-to-r ${theme}`}>
        <div className="flex items-center justify-between">
          {sidebarOpen && (
            <div>
              <h1 className="text-2xl font-bold text-white">CRUD</h1>
              <p className="text-xs text-white/80 font-medium mt-1">
                {portalName}
              </p>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <nav className="p-4">
        {menuItems.map((item, idx) => (
          <button
            key={idx}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl mb-2 transition-all ${
              item.active
                ? `bg-gradient-to-r ${theme} text-white shadow-lg`
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <item.icon size={20} />
            {sidebarOpen && <span className="font-medium">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="absolute bottom-0 w-full p-4 border-t border-gray-200">
        <button
          onClick={() => setCurrentPage("login")}
          className="w-full flex items-center gap-4 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-all font-medium"
        >
          <LogOut size={20} />
          {sidebarOpen && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
