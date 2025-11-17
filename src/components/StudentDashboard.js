import React, { useState } from "react";
import {
  BookOpen,
  Users,
  Award,
  Video,
  Menu,
  X,
  Home,
  User,
  Settings,
  LogOut,
  FileText,
  Clock,
  CheckCircle,
} from "lucide-react";
import Sidebar from "./Sidebar";
import CourseCard from "./CourseCard";

const StudentDashboard = ({ setCurrentPage }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const courses = [
    {
      id: 1,
      title: "Full Stack Web Development",
      instructor: "Sarah Johnson",
      progress: 65,
      duration: "12 weeks",
      enrolled: 1234,
      rating: 4.8,
      lessons: 48,
      image: "bg-gradient-to-br from-blue-500 to-purple-600",
    },
    {
      id: 2,
      title: "Data Science & Machine Learning",
      instructor: "Dr. Michael Chen",
      progress: 40,
      duration: "16 weeks",
      enrolled: 892,
      rating: 4.9,
      lessons: 64,
      image: "bg-gradient-to-br from-green-500 to-teal-600",
    },
    {
      id: 3,
      title: "UI/UX Design Masterclass",
      instructor: "Emma Williams",
      progress: 85,
      duration: "8 weeks",
      enrolled: 2156,
      rating: 4.7,
      lessons: 32,
      image: "bg-gradient-to-br from-pink-500 to-orange-600",
    },
    {
      id: 4,
      title: "Mobile App Development",
      instructor: "Alex Kumar",
      progress: 20,
      duration: "10 weeks",
      enrolled: 756,
      rating: 4.6,
      lessons: 40,
      image: "bg-gradient-to-br from-indigo-500 to-blue-600",
    },
    {
      id: 5,
      title: "Digital Marketing Pro",
      instructor: "Lisa Anderson",
      progress: 55,
      duration: "6 weeks",
      enrolled: 1543,
      rating: 4.8,
      lessons: 28,
      image: "bg-gradient-to-br from-red-500 to-pink-600",
    },
    {
      id: 6,
      title: "Cloud Computing & AWS",
      instructor: "James Wilson",
      progress: 30,
      duration: "14 weeks",
      enrolled: 678,
      rating: 4.9,
      lessons: 56,
      image: "bg-gradient-to-br from-cyan-500 to-blue-600",
    },
  ];

  const menuItems = [
    { icon: Home, label: "Dashboard", active: true },
    { icon: BookOpen, label: "My Courses" },
    { icon: Video, label: "Live Classes" },
    { icon: FileText, label: "Assignments" },
    { icon: Award, label: "Certificates" },
    { icon: User, label: "Profile" },
    { icon: Settings, label: "Settings" },
  ];

  const stats = [
    {
      icon: BookOpen,
      label: "Courses Enrolled",
      value: "12",
      color: "from-blue-500 to-blue-600",
      bg: "bg-blue-50",
    },
    {
      icon: CheckCircle,
      label: "Completed",
      value: "8",
      color: "from-green-500 to-green-600",
      bg: "bg-green-50",
    },
    {
      icon: Clock,
      label: "Hours Learned",
      value: "124",
      color: "from-orange-500 to-orange-600",
      bg: "bg-orange-50",
    },
    {
      icon: Award,
      label: "Certificates",
      value: "6",
      color: "from-purple-500 to-purple-600",
      bg: "bg-purple-50",
    },
  ];

  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        menuItems={menuItems}
        setCurrentPage={setCurrentPage}
        theme="from-blue-500 to-indigo-600"
        portalName="Student Portal"
      />

      <div className="flex-1 overflow-y-auto">
        <header className="bg-white shadow-sm p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Welcome back, Student!
              </h2>
              <p className="text-gray-600 mt-1">
                Ready to continue your learning journey?
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right mr-4">
                <p className="text-sm text-gray-600">Student ID</p>
                <p className="font-bold text-gray-800">#STU2024</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                JD
              </div>
            </div>
          </div>
        </header>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className={`${stat.bg} p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all transform hover:scale-105 border border-gray-200`}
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

          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800">My Courses</h3>
              <button className="px-6 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-medium hover:shadow-lg transition-all">
                View All
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
