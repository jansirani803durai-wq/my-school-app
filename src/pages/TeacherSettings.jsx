import { useState } from "react";
import "../TeacherDashboard.css";

export default function TeacherSettings({ onLogout = () => {} }) {
  const [teacher, setTeacher] = useState({
    name: "Sarah Johnson",
    email: "sarah@gmail.com",
    department: "Science & Mathematics",
    bio: "Experienced mathematics teacher",
  });

  const saveSettings = () => {
    localStorage.setItem("teacherSettings", JSON.stringify(teacher));
    alert("Settings Saved Successfully");
  };

  return (
    <div className="teacherApp">
      <main className="tMain">
        <section className="tContent">
          <h2>Teacher Settings</h2>
          <p>Manage teacher profile and preferences</p>

          <div className="panel">
            <label>Name</label>
            <input value={teacher.name} onChange={(e) => setTeacher({ ...teacher, name: e.target.value })} />

            <label>Email</label>
            <input value={teacher.email} onChange={(e) => setTeacher({ ...teacher, email: e.target.value })} />

            <label>Department</label>
            <input value={teacher.department} onChange={(e) => setTeacher({ ...teacher, department: e.target.value })} />

            <label>Bio</label>
            <textarea value={teacher.bio} onChange={(e) => setTeacher({ ...teacher, bio: e.target.value })} />

            <button className="aiFloating" style={{ position: "static" }} onClick={saveSettings}>
              Save Changes
            </button>

            <button className="logoutBtn" onClick={onLogout}>
              Logout
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}