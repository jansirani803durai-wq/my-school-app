import { useState } from "react";

import Sidebar from "./components/Sidebar.jsx";
import Header from "./components/Header.jsx";

import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Students from "./pages/Students.jsx";
import Academic from "./pages/Academic.jsx";
import Attendance from "./pages/Attendance.jsx";
import Fees from "./pages/Fees.jsx";
import Communication from "./pages/Communication.jsx";
import Reports from "./pages/Reports.jsx";
import Documents from "./pages/Documents.jsx";
import Settings from "./pages/Settings.jsx";
import Approvals from "./pages/Approvals.jsx";

import TeacherDashboard from "./pages/TeacherDashboard.jsx";
import TeacherSettings from "./pages/TeacherSettings.jsx";

const adminPages = {
  Dashboard,
  "User Management": Students,
  Teachers: Students,
  Academic,
  Attendance,
  Fees,
  Communication,
  Reports,
  Documents,
  Settings,
  Approvals,
};

const teacherPages = {
  Dashboard: TeacherDashboard,
  "My Classes": TeacherDashboard,
  Students: TeacherDashboard,
  Attendance: TeacherDashboard,
  Assignment: TeacherDashboard,
  "Exams & Marks": TeacherDashboard,
  Messages: TeacherDashboard,
  Settings: TeacherSettings,
};

export default function App() {
  const [role, setRole] = useState(localStorage.getItem("edusmartRole") || "Admin");
  const [active, setActive] = useState("Dashboard");
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const [isLogin, setIsLogin] = useState(
    localStorage.getItem("edusmartLogin") === "true"
  );

  const handleLogin = (selectedRole) => {
    localStorage.setItem("edusmartLogin", "true");
    localStorage.setItem("edusmartRole", selectedRole);
    setRole(selectedRole);
    setIsLogin(true);
    setActive("Dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("edusmartLogin");
    localStorage.removeItem("edusmartRole");
    setRole("Admin");
    setIsLogin(false);
    setActive("Dashboard");
  };

  if (!isLogin) {
    return <Login onLogin={handleLogin} />;
  }

  const pages = role === "Teacher" ? teacherPages : adminPages;
  const Page = pages[active] || Dashboard;

  if (role === "Teacher") {
    return (
      <Page
        search={search}
        setActive={setActive}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <div className="app">
      <Sidebar
        role={role}
        active={active}
        setActive={setActive}
        open={open}
        setOpen={setOpen}
        onLogout={handleLogout}
      />

      <main className="main">
        <Header setOpen={setOpen} search={search} setSearch={setSearch} />
        <Page search={search} setActive={setActive} onLogout={handleLogout} />
      </main>
    </div>
  );
}