import { useEffect, useState } from "react";
import { useSchool } from "../context/SchoolContext";

const defaultProfile = {
  logo: "",
  schoolName: "Lincoin Academy",
  email: "hfdauiskf2@gmail.com",
  phone: "8493208402",
  website: "www.lincoinacademy.edu",
  address: "123 Education Drive, Springfield, IL 628501",
  board: "CBSE",
  year: "1985",
};

const modules = [
  "Dashboard",
  "User Management",
  "Academic",
  "Attendance",
  "Fees",
  "Reports",
  "Documents",
  "Settings",
];

const roles = ["Admin", "Teacher", "Staff", "Parent"];

const defaultPermissions = modules.map((m, i) => ({
  id: i + 1,
  module: m,
  Admin: true,
  Teacher: ["Dashboard", "Academic", "Attendance", "Reports"].includes(m),
  Staff: ["Dashboard", "Attendance"].includes(m),
  Parent: ["Dashboard", "Attendance", "Fees", "Reports"].includes(m),
}));

const defaultYears = [
  { id: 1, title: "2025-2026", from: "2025/08/01", to: "2026/06/30", status: "Current" },
  { id: 2, title: "2024-2025", from: "2024/08/01", to: "2025/06/30", status: "Past" },
  { id: 3, title: "2023-2024", from: "2023/08/01", to: "2024/06/30", status: "Past" },
];

const defaultIntegration = {
  stripeEnabled: true,
  stripeSecret: "sk_live_********",
  stripeWebhook: "whsec_********",
  razorEnabled: true,
  razorKey: "rzp_live_",
  razorSecret: "********",
};

function Icon({ name }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const icons = {
    school: <svg {...common}><path d="M3 21h18" /><path d="M5 21V7l7-4 7 4v14" /><path d="M9 21v-6h6v6" /><path d="M9 10h.01M12 10h.01M15 10h.01" /></svg>,
    shield: <svg {...common}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
    calendar: <svg {...common}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M8 2v4M16 2v4M3 10h18" /></svg>,
    integration: <svg {...common}><path d="M8 12h8" /><path d="M9 7H7a5 5 0 0 0 0 10h2" /><path d="M15 7h2a5 5 0 0 1 0 10h-2" /></svg>,
    upload: <svg {...common}><path d="M12 16V3" /><path d="M7 8l5-5 5 5" /><path d="M4 21h16" /></svg>,
    user: <svg {...common}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3-7 8-7s8 3 8 7" /></svg>,
    plus: <svg {...common}><path d="M12 5v14M5 12h14" /></svg>,
    save: <svg {...common}><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" /><path d="M17 21v-8H7v8" /><path d="M7 3v5h8" /></svg>,
    eye: <svg {...common}><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" /><circle cx="12" cy="12" r="3" /></svg>,
    dashboard: <svg {...common}><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></svg>,
    academic: <svg {...common}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z" /></svg>,
    fees: <svg {...common}><path d="M6 4h12M6 9h12M8 4c5 0 5 10 0 10h7M8 14l7 6" /></svg>,
    report: <svg {...common}><path d="M4 19V5" /><path d="M9 19v-8" /><path d="M14 19V9" /><path d="M19 19V3" /></svg>,
    document: <svg {...common}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /></svg>,
    settings: <svg {...common}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1A2 2 0 1 1 4.2 17l.1-.1A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.6-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1A2 2 0 1 1 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1A2 2 0 1 1 19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.1a2 2 0 1 1 0 4H21a1.7 1.7 0 0 0-1.6 1z" /></svg>,
  };

  return icons[name] || icons.settings;
}

export default function Settings() {
  const [tab, setTab] = useState("profile");
   
  const { profile, setProfile } = useSchool();

  const [permissions, setPermissions] = useState(() => {
    return JSON.parse(localStorage.getItem("rolePermissions")) || defaultPermissions;
  });

  const [years, setYears] = useState(() => {
    return JSON.parse(localStorage.getItem("academicYears")) || defaultYears;
  });

  const [integration, setIntegration] = useState(() => {
    return JSON.parse(localStorage.getItem("integrationSettings")) || defaultIntegration;
  });

  useEffect(() => localStorage.setItem("schoolProfile", JSON.stringify(profile)), [profile]);
  useEffect(() => localStorage.setItem("rolePermissions", JSON.stringify(permissions)), [permissions]);
  useEffect(() => localStorage.setItem("academicYears", JSON.stringify(years)), [years]);
  useEffect(() => localStorage.setItem("integrationSettings", JSON.stringify(integration)), [integration]);

  const handleLogo = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) return alert("Logo must be below 2MB");

    const reader = new FileReader();
    reader.onload = () => setProfile({ ...profile, logo: reader.result });
    reader.readAsDataURL(file);
  };

  const togglePermission = (id, role) => {
    setPermissions(
      permissions.map((p) =>
        p.id === id ? { ...p, [role]: !p[role] } : p
      )
    );
  };

  const addYear = () => {
    const title = prompt("Enter academic year eg: 2026-2027");
    if (!title) return;

    const next = [
      ...years.map((y) => ({ ...y, status: "Past" })),
      {
        id: Date.now(),
        title,
        from: "2026/08/01",
        to: "2027/06/30",
        status: "Current",
      },
    ];

    setYears(next);
    alert("Academic year added");
  };

  const makeCurrent = (id) => {
    setYears(years.map((y) => ({ ...y, status: y.id === id ? "Current" : "Past" })));
  };

  const exportExcel = () => {
    const rows = [
      ["School Name", profile.schoolName],
      ["Email", profile.email],
      ["Phone", profile.phone],
      ["Website", profile.website],
      ["Board", profile.board],
      ["Established Year", profile.year],
    ];

    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "settings.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="settingsPage">
      <div className="settingsTop">
        <div>
          <h1>Settings</h1>
          <p>Configure school profile, permisson and integration</p>
        </div>

        <button className="settingsExport" onClick={exportExcel}>
          <Icon name="upload" />
          Export Excel
        </button>
      </div>

      <div className="settingsTabs">
        <button className={tab === "profile" ? "active" : ""} onClick={() => setTab("profile")}>
          <Icon name="school" /> School Profile
        </button>
        <button className={tab === "roles" ? "active" : ""} onClick={() => setTab("roles")}>
          <Icon name="shield" /> Roles & permission
        </button>
        <button className={tab === "year" ? "active" : ""} onClick={() => setTab("year")}>
          <Icon name="calendar" /> Academic Year
        </button>
        <button className={tab === "integration" ? "active" : ""} onClick={() => setTab("integration")}>
          <Icon name="integration" /> Integration
        </button>
      </div>

      {tab === "profile" && (
        <div className="profileCard">
          <h2>School Profile</h2>

          <div className="logoRow">
            <div className="logoCircle">
              {profile.logo ? <img src={profile.logo} alt="logo" /> : <Icon name="user" />}
            </div>

            <label className="uploadLogo">
              <Icon name="upload" />
              <b>Upload Logo</b>
              <small>PNG or JPG max 2MB</small>
              <input type="file" accept="image/*" onChange={handleLogo} hidden />
            </label>
          </div>

          <div className="formGrid one">
            <label>
              School Name
              <input value={profile.schoolName} onChange={(e) => setProfile({ ...profile, schoolName: e.target.value })} />
            </label>

            <label>
              Email
              <input value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
            </label>
          </div>

          <div className="formGrid">
            <label>
              Phone
              <input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
            </label>

            <label>
              Website
              <input value={profile.website} onChange={(e) => setProfile({ ...profile, website: e.target.value })} />
            </label>
          </div>

          <div className="formGrid one">
            <label>
              Address
              <input value={profile.address} onChange={(e) => setProfile({ ...profile, address: e.target.value })} />
            </label>
          </div>

          <div className="formGrid">
            <label>
              Board / Affiliation
              <select value={profile.board} onChange={(e) => setProfile({ ...profile, board: e.target.value })}>
                <option>CBSE</option>
                <option>ICSE</option>
                <option>State Board</option>
                <option>Matriculation</option>
              </select>
            </label>

            <label>
              Established Year
              <input value={profile.year} onChange={(e) => setProfile({ ...profile, year: e.target.value })} />
            </label>
          </div>

          <button className="primaryBtn" onClick={() => alert("Changes saved successfully")}>
            Save Changes
          </button>
        </div>
      )}

      {tab === "roles" && (
        <div className="permissionTable">
          <table>
            <thead>
              <tr>
                <th>Modules</th>
                {roles.map((r) => <th key={r}>{r}</th>)}
              </tr>
            </thead>

            <tbody>
              {permissions.map((row) => (
                <tr key={row.id}>
                  <td className="moduleName">
                    <span><Icon name={row.module === "Academic" ? "academic" : row.module === "Fees" ? "fees" : row.module === "Reports" ? "report" : row.module === "Documents" ? "document" : row.module === "Settings" ? "settings" : row.module === "Attendance" ? "calendar" : "dashboard"} /></span>
                    {row.module}
                  </td>

                  {roles.map((role) => (
                    <td key={role}>
                      <button
                        className={`switch ${row[role] ? "on" : ""}`}
                        onClick={() => togglePermission(row.id, role)}
                      >
                        <span></span>
                      </button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "year" && (
        <div className="yearSection">
          <div className="yearTop">
            <div>
              <h2>Academic Years</h2>
              <p>Manage school academic year calendar</p>
            </div>

            <button className="addYearBtn" onClick={addYear}>
              <Icon name="plus" />
              Add Year
            </button>
          </div>

          <div className="yearList">
            {years.map((y) => (
              <div className="yearCard" key={y.id}>
                <div className="yearLeft">
                  <span><Icon name="attendance" /></span>
                  <div>
                    <h3>{y.title}</h3>
                    <p>{y.from} - {y.to}</p>
                  </div>
                </div>

                <button
                  className={y.status === "Current" ? "current" : "past"}
                  onClick={() => makeCurrent(y.id)}
                >
                  {y.status}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "integration" && (
        <div className="integrationGrid">
          <PaymentCard
            title="Stripe"
            desc="Accept online fee payments via cards"
            enabled={integration.stripeEnabled}
            onToggle={() => setIntegration({ ...integration, stripeEnabled: !integration.stripeEnabled })}
            fields={[
              ["Secret Key", "stripeSecret"],
              ["WebHook Secret", "stripeWebhook"],
            ]}
            data={integration}
            setData={setIntegration}
          />

          <PaymentCard
            title="Razorpay"
            desc="Indian payment gateway for fees collect"
            enabled={integration.razorEnabled}
            onToggle={() => setIntegration({ ...integration, razorEnabled: !integration.razorEnabled })}
            fields={[
              ["Key ID", "razorKey"],
              ["Key Secret", "razorSecret"],
            ]}
            data={integration}
            setData={setIntegration}
          />
        </div>
      )}
    </div>
  );
}

function PaymentCard({ title, desc, enabled, onToggle, fields, data, setData }) {
  const [show, setShow] = useState({});

  return (
    <div className="paymentCard">
      <div className="paymentHead">
        <span><Icon name="fees" /></span>

        <div>
          <h2>{title}</h2>
          <p>{desc}</p>
        </div>

        <button className={`switch ${enabled ? "on" : ""}`} onClick={onToggle}>
          <span></span>
        </button>
      </div>

      {enabled && (
        <>
          {fields.map(([label, key]) => (
            <label key={key}>
              {label}
              <div className="secretInput">
                <input
                  type={show[key] ? "text" : "password"}
                  value={data[key]}
                  onChange={(e) => setData({ ...data, [key]: e.target.value })}
                />

                <button
                  type="button"
                  onClick={() => setShow({ ...show, [key]: !show[key] })}
                >
                  <Icon name="eye" />
                </button>
              </div>
            </label>
          ))}

          <button
            className="primaryBtn"
            onClick={() => alert(`${title} saved successfully`)}
          >
            ✓ Save
          </button>
        </>
      )}
    </div>
  );
}