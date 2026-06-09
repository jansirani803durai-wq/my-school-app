import { Icon } from "./Icons.jsx";

const menu = [
  "Dashboard",
  "User Management",
  "Academic",
  "Attendance",
  "Fees",
  "Communication",
  "Reports",
  "Documents",
  "Settings",
  "Approvals",
];

export default function Sidebar({
  active,
  setActive,
  open,
  setOpen,
  onLogout,
}) {
  return (
    <>
      <div
        className={`overlay ${open ? "show" : ""}`}
        onClick={() => setOpen(false)}
      ></div>

      <aside className={`sidebar ${open ? "show" : ""}`}>
        <div className="brand">
          <div className="brandIcon">
            <Icon name="logo" />
          </div>

          <h1>EduSmart</h1>

          <button className="sideClose" onClick={() => setOpen(false)}>
            <Icon name="close" />
          </button>
        </div>

        <nav className="sideNav">
          {menu.map((item) => (
            <button
              key={item}
              className={`navItem ${active === item ? "active" : ""}`}
              onClick={() => {
                setActive(item);
                setOpen(false);
              }}
            >
              <Icon
                name={
                  item === "Dashboard"
                    ? "dashboard"
                    : item === "User Management"
                    ? "users"
                    : item === "Academic"
                    ? "book"
                    : item === "Attendance"
                    ? "calendar"
                    : item === "Fees"
                    ? "rupee"
                    : item === "Communication"
                    ? "message"
                    : item === "Reports"
                    ? "report"
                    : item === "Documents"
                    ? "folder"
                    : item === "Settings"
                    ? "settings"
                    : "approval"
                }
              />

              {item}
            </button>
          ))}
        </nav>

        <div className="sidebarBottom">
          <div className="sideProfile">
            <img
              src="https://i.pravatar.cc/100?img=5"
              alt="Sarah Johnson"
            />

            <div>
              <h4>Sarah Johnson</h4>
              <p>Teacher</p>
            </div>
          </div>

          <button className="logoutBtn" onClick={onLogout}>
            <Icon name="logout" />
            Logout
          </button>
          
        </div>
      </aside>
    </>
  );
}