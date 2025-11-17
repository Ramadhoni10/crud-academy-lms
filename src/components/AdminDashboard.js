import React, { useState } from "react";
import {
  BookOpen,
  Users,
  Award,
  Video,
  Home,
  Settings,
  FileText,
  CheckCircle,
  TrendingUp,
  BarChart3,
} from "lucide-react";
import Sidebar from "./Sidebar";

const AdminDashboard = ({ setCurrentPage }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    { icon: Home, label: "Dashboard", active: true },
    { icon: Users, label: "Manage Users" },
    { icon: BookOpen, label: "Manage Courses" },
    { icon: FileText, label: "Content Management" },
    { icon: BarChart3, label: "Analytics" },
    { icon: Award, label: "Certifications" },
    { icon: Settings, label: "Settings" },
  ];

  const stats = [
    {
      icon: Users,
      label: "Total Users",
      value: "2,543",
      change: "+12%",
      color: "from-blue-500 to-blue-600",
      bg: "bg-blue-50",
    },
    {
      icon: BookOpen,
      label: "Total Courses",
      value: "87",
      change: "+5%",
      color: "from-green-500 to-green-600",
      bg: "bg-green-50",
    },
    {
      icon: Video,
      label: "Active Sessions",
      value: "342",
      change: "+18%",
      color: "from-orange-500 to-orange-600",
      bg: "bg-orange-50",
    },
    {
      icon: Award,
      label: "Certificates Issued",
      value: "1,256",
      change: "+23%",
      color: "from-purple-500 to-purple-600",
      bg: "bg-purple-50",
    },
  ];

  const activities = [
    {
      action: "New user registered",
      user: "John Doe",
      time: "5 minutes ago",
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      action: "Course completed",
      user: "Sarah Smith",
      time: "15 minutes ago",
      icon: CheckCircle,
      color: "bg-green-100 text-green-600",
    },
    {
      action: "New course added",
      user: "Admin",
      time: "1 hour ago",
      icon: BookOpen,
      color: "bg-purple-100 text-purple-600",
    },
    {
      action: "Certificate issued",
      user: "Mike Johnson",
      time: "2 hours ago",
      icon: Award,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  const quickActions = [
    { label: "Add User", icon: Users, color: "from-blue-500 to-blue-600" },
    {
      label: "Create Course",
      icon: BookOpen,
      color: "from-green-500 to-green-600",
    },
    {
      label: "View Reports",
      icon: BarChart3,
      color: "from-orange-500 to-orange-600",
    },
    {
      label: "Manage Content",
      icon: FileText,
      color: "from-purple-500 to-purple-600",
    },
  ];

  return (
    <div className="flex h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        menuItems={menuItems}
        setCurrentPage={setCurrentPage}
        theme="from-purple-500 to-pink-600"
        portalName="Admin Panel"
      />

      <div className="flex-1 overflow-y-auto">
        <header className="bg-white shadow-sm p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Admin Dashboard
              </h2>
              <p className="text-gray-600 mt-1">
                Manage courses, users, and content efficiently
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right mr-4">
                <p className="text-sm text-gray-600">Admin ID</p>
                <p className="font-bold text-gray-800">#ADM001</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                AD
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
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`bg-gradient-to-br ${stat.color} p-4 rounded-xl shadow-lg`}
                  >
                    <stat.icon className="text-white" size={28} />
                  </div>
                  <span className="text-green-600 text-sm font-semibold bg-green-100 px-3 py-1 rounded-full">
                    {stat.change}
                  </span>
                </div>
                <p className="text-gray-600 text-sm font-medium">
                  {stat.label}
                </p>
                <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-800">
                  Recent Activities
                </h3>
                <TrendingUp className="text-purple-600" size={24} />
              </div>
              <div className="space-y-4">
                {activities.map((activity, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 py-3 px-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <div className={`p-2 rounded-lg ${activity.color}`}>
                      <activity.icon size={20} />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">
                        {activity.action}
                      </p>
                      <p className="text-sm text-gray-600">{activity.user}</p>
                    </div>
                    <span className="text-xs text-gray-500">
                      {activity.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-800">
                  Quick Actions
                </h3>
                <Settings className="text-purple-600" size={24} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {quickActions.map((action, idx) => (
                  <button
                    key={idx}
                    className={`bg-gradient-to-br ${action.color} text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105`}
                  >
                    <action.icon size={32} className="mb-3" />
                    <p className="font-semibold">{action.label}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
