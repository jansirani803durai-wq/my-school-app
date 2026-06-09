import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  BookOpen,
  ClipboardList,
  MessageSquare,
  Settings,
  LogOut,
} from "lucide-react";

export default function TeacherSidebar({
  active,
  setActive,
  setRole,
  setIsLogin,
}) {
  const menu = [
    "Dashboard",
    "My Classes",
    "Students",
    "Attendance",
    "Assignment",
    "Exams & Marks",
    "Messages",
    "Settings",
  ];

  const logout = () => {
    localStorage.removeItem("edusmartLogin");
    localStorage.removeItem("edusmartRole");

    setRole("");
    setIsLogin(false);
  };

  return (
    <aside className="tSidebar">
      <div className="logo">
        <h1>EduSmart</h1>
      </div>

      <nav>
        {menu.map((item) => (
          <button
            key={item}
            className={active === item ? "active" : ""}
            onClick={() => setActive(item)}
          >
            {item === "Dashboard" && <LayoutDashboard />}
            {item === "My Classes" && <Users />}
            {item === "Students" && <Users />}
            {item === "Attendance" && <CalendarCheck />}
            {item === "Assignment" && <BookOpen />}
            {item === "Exams & Marks" && <ClipboardList />}
            {item === "Messages" && <MessageSquare />}
            {item === "Settings" && <Settings />}

            {item}
          </button>
        ))}
      </nav>

      <div className="teacherBottom">
        <button
          className="logoutBtn"
          onClick={logout}
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}