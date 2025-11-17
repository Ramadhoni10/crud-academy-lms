import React, { useState } from "react";
import LoginPage from "./components/LoginPage";
import StudentDashboard from "./components/StudentDashboard";
import AdminDashboard from "./components/AdminDashboard";
import SuperAdminDashboard from "./components/SuperAdminDashboard";

const App = () => {
  const [currentPage, setCurrentPage] = useState("login");
  const [userRole, setUserRole] = useState("student");

  const renderPage = () => {
    switch (currentPage) {
      case "login":
        return (
          <LoginPage
            setCurrentPage={setCurrentPage}
            userRole={userRole}
            setUserRole={setUserRole}
          />
        );
      case "dashboard":
        return <StudentDashboard setCurrentPage={setCurrentPage} />;
      case "admin-dashboard":
        return <AdminDashboard setCurrentPage={setCurrentPage} />;
      case "superadmin-dashboard":
        return <SuperAdminDashboard setCurrentPage={setCurrentPage} />;
      default:
        return (
          <LoginPage
            setCurrentPage={setCurrentPage}
            userRole={userRole}
            setUserRole={setUserRole}
          />
        );
    }
  };

  return <div className="App">{renderPage()}</div>;
};

export default App;
