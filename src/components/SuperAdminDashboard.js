import React, { useState } from "react";
import { BookOpen, Users, Home, User, Settings, FileText } from "lucide-react";
import Sidebar from "./Sidebar";

const SuperAdminDashboard = ({ setCurrentPage }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    { icon: Home, label: "Dashboard", active: true },
    { icon: Users, label: "All Users" },
    { icon: User, label: "Admin Management" },
    { icon: BookOpen, label: "All Courses" },
    { icon: FileText, label: "System Logs" },
    { icon: Settings, label: "System Settings" },
  ];

  const stats = [
    {
      icon: Users,
      label: "Total Students",
      value: "2,486",
      color: "from-blue-500 to-blue-600",
      bg: "bg-blue-50",
    },
    {
      icon: User,
      label: "Total Admins",
      value: "57",
      color: "from-purple-500 to-purple-600",
      bg: "bg-purple-50",
    },
    {
      icon: BookOpen,
      label: "System Courses",
      value: "87",
      color: "from-green-500 to-green-600",
      bg: "bg-green-50",
    },
    {
      icon: Settings,
      label: "Server Status",
      value: "99.9%",
      color: "from-red-500 to-red-600",
      bg: "bg-red-50",
    },
  ];

  const systemOverview = [
    {
      label: "Database Status",
      value: "Online",
      color: "bg-green-50 border-green-200",
      valueColor: "text-green-600",
    },
    {
      label: "API Response Time",
      value: "45ms",
      color: "bg-blue-50 border-blue-200",
      valueColor: "text-blue-600",
    },
    {
      label: "Storage Used",
      value: "67%",
      color: "bg-orange-50 border-orange-200",
      valueColor: "text-orange-600",
    },
    {
      label: "Active Sessions",
      value: "342",
      color: "bg-purple-50 border-purple-200",
      valueColor: "text-purple-600",
    },
  ];

  const adminActions = [
    {
      action: "Admin role assigned",
      admin: "Super Admin",
      time: "10 minutes ago",
    },
    {
      action: "System backup completed",
      admin: "System",
      time: "30 minutes ago",
    },
    {
      action: "User permissions updated",
      admin: "Admin John",
      time: "1 hour ago",
    },
    {
      action: "Course catalog updated",
      admin: "Admin Sarah",
      time: "2 hours ago",
    },
  ];

  return (
    <div className="flex h-screen bg-gradient-to-br from-red-50 to-orange-50">
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        menuItems={menuItems}
        setCurrentPage={setCurrentPage}
        theme="from-red-500 to-orange-600"
        portalName="Super Admin"
      />

      <div className="flex-1 overflow-y-auto">
        <header className="bg-white shadow-sm p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                Super Admin Dashboard
              </h2>
              <p className="text-gray-600 mt-1">
                Complete system control and management
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right mr-4">
                <p className="text-sm text-gray-600">Super Admin ID</p>
                <p className="font-bold text-gray-800">#SA001</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                SA
              </div>
            </div>
          </div>
        </header>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className={`${stat.bg} p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-200`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`bg-gradient-to-br ${stat.color} p-4 rounded-xl shadow-lg`}
                  >
                    <stat.icon className="text-white" size={28} />
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm font-medium">
                      {stat.label}
                    </p>
                    <p className="text-3xl font-bold text-gray-800">
                      {stat.value}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                System Overview
              </h3>
              <div className="space-y-4">
                {systemOverview.map((item, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center justify-between py-3 px-4 rounded-xl border ${item.color}`}
                  >
                    <span className="text-gray-700 font-medium">
                      {item.label}
                    </span>
                    <span className={`font-bold ${item.valueColor}`}>
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Recent Admin Actions
              </h3>
              <div className="space-y-4">
                {adminActions.map((activity, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <div>
                      <p className="font-semibold text-gray-800">
                        {activity.action}
                      </p>
                      <p className="text-sm text-gray-600">{activity.admin}</p>
                    </div>
                    <span className="text-xs text-gray-500">
                      {activity.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
