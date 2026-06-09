import { useMemo, useState } from "react";
import { useSchool } from "../context/SchoolContext.jsx";

const defaultStudents = [
  ["Liam Smith", "ADM001", "Grade 5 A", "Present", ""],
  ["Noah Johnson", "ADM002", "Grade 4 A", "Present", ""],
  ["Emily Brown", "ADM003", "Grade 6 B", "Absent", "Sick leave"],
  ["Olivia Williams", "ADM004", "Grade 4 A", "Late", "15 min late"],
  ["Ethan Jones", "ADM005", "Grade 5 A", "Present", ""],
  ["Ava Davis", "ADM006", "Grade 6 A", "Absent", "Family event"],
  ["Mason Garcia", "ADM007", "Grade 4 B", "Present", ""],
  ["Sophia Martinez", "ADM008", "Grade 7 A", "Present", ""],
  ["James Hernandez", "ADM009", "Grade 5 B", "Present", ""],
  ["Isabella Lopez", "ADM010", "Grade 8 A", "Present", ""],
  ["William Wilson", "ADM011", "Grade 3 A", "Present", ""],
].map((s, i) => ({
  id: i + 1,
  name: s[0],
  roll: s[1],
  className: s[2],
  status: s[3],
  remarks: s[4],
}));

const defaultStaff = [
  ["Sarah Johnson", "STF001", "Teacher", "Present", ""],
  ["Robert Chen", "STF002", "Teacher", "Present", ""],
  ["Maria Santos", "STF003", "Teacher", "Late", "Traffic"],
  ["James Porter", "STF004", "Teacher", "Absent", "Leave"],
  ["Lisa Park", "STF005", "Admin", "Present", ""],
  ["David Kim", "STF006", "Teacher", "Excused", "Permission"],
].map((s, i) => ({
  id: i + 1,
  name: s[0],
  roll: s[1],
  className: s[2],
  status: s[3],
  remarks: s[4],
}));

function StudentIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 8.5 12 4l8 4.5-8 4.5L4 8.5Z" />
      <path d="M6 11v4.5c0 1.4 2.7 3.5 6 3.5s6-2.1 6-3.5V11" />
    </svg>
  );
}

function StaffIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15Z" />
    </svg>
  );
}

function EditIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v6M14 11v6M9 6V4h6v2" />
    </svg>
  );
}

export default function Attendance() {
  const [tab, setTab] = useState("student");

  const {
  attendance: studentRows,
  setAttendance: setStudentRows,
  } = useSchool();

  const [staffRows, setStaffRows] = useState(() => {
    const saved = localStorage.getItem("staffAttendance");
    return saved ? JSON.parse(saved) : defaultStaff;
  });

  const [search, setSearch] = useState("");
  const [grade, setGrade] = useState("All Grade");
  const [period, setPeriod] = useState("Day");

  const [modal, setModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const emptyForm = {
    name: "",
    roll: "",
    className: "",
    status: "Present",
    remarks: "",
  };

  const [form, setForm] = useState(emptyForm);

  const rows = tab === "student" ? studentRows : staffRows;

  const saveRows = (data) => {
  if (tab === "student") {
    setStudentRows(data);
  } else {
    setStaffRows(data);
    localStorage.setItem("staffAttendance", JSON.stringify(data));
  }
  };

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      const text = `${r.name} ${r.roll} ${r.className} ${r.status}`.toLowerCase();
      const searchOk = text.includes(search.toLowerCase());
      const gradeOk = grade === "All Grade" || r.className.includes(grade);
      return searchOk && gradeOk;
    });
  }, [rows, search, grade]);

  const counts = useMemo(() => {
    return {
      present: filtered.filter((r) => r.status === "Present").length,
      absent: filtered.filter((r) => r.status === "Absent").length,
      late: filtered.filter((r) => r.status === "Late").length,
      excused: filtered.filter((r) => r.status === "Excused").length,
    };
  }, [filtered]);

  const changeStatus = (id, status) => {
    const updated = rows.map((r) =>
      r.id === id ? { ...r, status } : r
    );
    saveRows(updated);
  };

  const changeRemark = (id, remarks) => {
    const updated = rows.map((r) =>
      r.id === id ? { ...r, remarks } : r
    );
    saveRows(updated);
  };

  const openAdd = () => {
    setEditId(null);
    setForm(emptyForm);
    setModal(true);
  };

  const openEdit = (row) => {
    setEditId(row.id);
    setForm(row);
    setModal(true);
  };

  const submitForm = (e) => {
    e.preventDefault();

    if (!form.name || !form.roll || !form.className) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      saveRows(rows.map((r) => (r.id === editId ? { ...r, ...form } : r)));
      alert("Updated Successfully");
    } else {
      saveRows([{ ...form, id: Date.now() }, ...rows]);
      alert("Added Successfully");
    }

    setModal(false);
    setEditId(null);
    setForm(emptyForm);
  };

  const deleteRow = (id) => {
    if (confirm("Delete this record?")) {
      saveRows(rows.filter((r) => r.id !== id));
    }
  };

  const saveBatch = () => {
    saveRows(rows);
    alert("Attendance Saved Successfully");
  };

  const exportExcel = () => {
    const header = [
      "Name",
      tab === "student" ? "Roll No" : "Staff ID",
      tab === "student" ? "Class" : "Role",
      "Status",
      "Remarks",
      "Period",
    ];

    const data = filtered.map((r) => [
      r.name,
      r.roll,
      r.className,
      r.status,
      r.remarks,
      period,
    ]);

    const csv = [header, ...data]
      .map((row) =>
        row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `${tab}-attendance-${period}.csv`;
    a.click();

    URL.revokeObjectURL(url);
    alert("Exported Successfully");
  };

  return (
    <div className="attendancePage">
      <div className="attendanceTop">
        <div>
          <h1>Attendance</h1>
          <p>Track and manage student and staff attendance</p>
        </div>

        <div className="attendanceActions">
          <button className="whiteBtn exportBtn" onClick={exportExcel}>
            <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M12 3v12" />
                <path d="M8 11l4 4 4-4" />
                <path d="M4 21h16" />
            </svg>

            <span>Export Excel</span>
            </button>
          <button className="blueBtn" onClick={openAdd}>
            + Add {tab === "student" ? "Student" : "Staff"}
          </button>
        </div>
      </div>

      <div className="attendanceTabs">
        <button
          className={tab === "student" ? "active" : ""}
          onClick={() => {
            setTab("student");
            setGrade("All Grade");
          }}
        >
          <StudentIcon /> Student Attendance
        </button>

        <button
          className={tab === "staff" ? "active" : ""}
          onClick={() => {
            setTab("staff");
            setGrade("All Grade");
          }}
        >
          <StaffIcon /> Staff Attendance
        </button>
      </div>

      <div className="attendanceStats">
        <div className="attStat present">
          <span>✓</span>
          <h2>{counts.present}</h2>
          <p>Present</p>
        </div>

        <div className="attStat absent">
          <span>×</span>
          <h2>{counts.absent}</h2>
          <p>Absent</p>
        </div>

        <div className="attStat late">
          <span>◷</span>
          <h2>{counts.late}</h2>
          <p>Late</p>
        </div>

        <div className="attStat excused">
          <span>☑</span>
          <h2>{counts.excused}</h2>
          <p>Excused</p>
        </div>
      </div>

      <div className="attendanceFilters">
        <div className="attSearch">
          🔍
          <input
            placeholder={
              tab === "student"
                ? "Search Student or roll no......"
                : "Search Staff or ID......"
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

    
        <select value={grade} onChange={(e) => setGrade(e.target.value)}>
          <option>All Grade</option>

          {tab === "student" ? (
            <>
              <option>Grade 3</option>
              <option>Grade 4</option>
              <option>Grade 5</option>
              <option>Grade 6</option>
              <option>Grade 7</option>
              <option>Grade 8</option>
            </>
          ) : (
            <>
              <option>Teacher</option>
              <option>Admin</option>
            </>
          )}
        </select>

        <button className="blueBtn saveBatch" onClick={saveBatch}>
          Save Batch
        </button>
      </div>

      <div className="attendanceTable">
        <table>
          <thead>
            <tr>
              <th>{tab === "student" ? "Student" : "Staff"}</th>
              <th>{tab === "student" ? "Roll No" : "Staff ID"}</th>
              <th>{tab === "student" ? "Class" : "Role"}</th>
              <th>Status</th>
              <th>Remarks</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((r) => (
              <tr key={r.id}>
                <td>{r.name}</td>
                <td>{r.roll}</td>
                <td>{r.className}</td>

                <td>
                  <div className="statusGroup">
                    <button
                      className={r.status === "Present" ? "active presentBtn" : ""}
                      onClick={() => changeStatus(r.id, "Present")}
                    >
                      ✓ Present
                    </button>

                    <button
                      className={r.status === "Absent" ? "active absentBtn" : ""}
                      onClick={() => changeStatus(r.id, "Absent")}
                    >
                      × Absent
                    </button>

                    <button
                      className={r.status === "Late" ? "active lateBtn" : ""}
                      onClick={() => changeStatus(r.id, "Late")}
                    >
                      ◷ Late
                    </button>

                    <button
                      className={r.status === "Excused" ? "active excusedBtn" : ""}
                      onClick={() => changeStatus(r.id, "Excused")}
                    >
                      ☑ Excused
                    </button>
                  </div>
                </td>

                <td>
                  <input
                    className="remarksInput"
                    placeholder="Add remarks"
                    value={r.remarks}
                    onChange={(e) => changeRemark(r.id, e.target.value)}
                  />
                </td>

                <td>
                  <div className="attActionBtns">
                    <button onClick={() => openEdit(r)}>
                      <EditIcon />
                    </button>

                    <button className="red" onClick={() => deleteRow(r.id)}>
                      <TrashIcon />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && <p className="noData">No attendance found</p>}
      </div>

      {modal && (
        <div className="modal">
          <form className="attendanceModal" onSubmit={submitForm}>
            <h2>
              {editId ? "Edit" : "Add"}{" "}
              {tab === "student" ? "Student" : "Staff"} Attendance
            </h2>

            <div className="formGrid">
              <label>
                Name
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>

              <label>
                {tab === "student" ? "Roll No" : "Staff ID"}
                <input
                  value={form.roll}
                  onChange={(e) => setForm({ ...form, roll: e.target.value })}
                />
              </label>

              <label>
                {tab === "student" ? "Class" : "Role"}
                <input
                  value={form.className}
                  onChange={(e) =>
                    setForm({ ...form, className: e.target.value })
                  }
                />
              </label>

              <label>
                Status
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option>Present</option>
                  <option>Absent</option>
                  <option>Late</option>
                  <option>Excused</option>
                </select>
              </label>

              <label>
                Remarks
                <input
                  value={form.remarks}
                  onChange={(e) =>
                    setForm({ ...form, remarks: e.target.value })
                  }
                />
              </label>
            </div>

            <div className="modalBtns">
              <button
                type="button"
                className="cancelBtn"
                onClick={() => setModal(false)}
              >
                Cancel
              </button>

              <button type="submit" className="submitStudentBtn">
                {editId ? "Update" : "Add"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}