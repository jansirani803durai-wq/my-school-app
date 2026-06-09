import { useMemo, useState } from "react";
import { useSchool } from "../context/SchoolContext.jsx";

const defaultRequests = [
  { id: 1, name: "Sarah Connor", role: "Teacher", reason: "Medical Leave request for 3 days", type: "Leave Request", date: "2026-04-10", status: "Pending" },
  { id: 2, name: "James Porter", role: "Teacher", reason: "Attendance correction request", type: "Attendance Edit", date: "2026-04-10", status: "Pending" },
  { id: 3, name: "Robert Chen", role: "Staff", reason: "Attendance correction", type: "Attendance Edit", date: "2026-04-10", status: "Pending" },
  { id: 4, name: "Sarah Connor", role: "Teacher", reason: "Medical Leave request for 3 days", type: "Leave Request", date: "2026-04-10", status: "Approved" },
  { id: 5, name: "Emily Brown", role: "Student", reason: "Exam result correction request", type: "Result Edit", date: "2026-04-11", status: "Rejected" },
  { id: 6, name: "Noah Johnson", role: "Student", reason: "Certificate approval request", type: "Certificate", date: "2026-04-12", status: "Pending" },
];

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
    user: (
      <svg {...common}>
        <circle cx="9" cy="7" r="3" />
        <path d="M3 19c0-3.5 2.5-6 6-6s6 2.5 6 6" />
        <circle cx="18" cy="8" r="2" />
        <path d="M16 14c2.5.3 5 2 5 5" />
      </svg>
    ),
    building: (
      <svg {...common}>
        <path d="M3 21h18" />
        <path d="M5 21V5h14v16" />
        <path d="M9 9h1M14 9h1M9 13h1M14 13h1M9 17h1M14 17h1" />
      </svg>
    ),
    checkCircle: (
      <svg {...common}>
        <circle cx="12" cy="12" r="10" />
        <path d="m8 12 3 3 5-6" />
      </svg>
    ),
    clock: (
      <svg {...common}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    trendDown: (
      <svg {...common}>
        <path d="M3 7l6 6 4-4 8 8" />
        <path d="M17 17h4v-4" />
      </svg>
    ),
    filter: (
      <svg {...common}>
        <path d="M3 5h18l-7 8v5l-4 2v-7L3 5z" />
      </svg>
    ),
    calendar: (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M8 2v4M16 2v4M3 10h18" />
      </svg>
    ),
    approve: (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 3 3 5-6" />
      </svg>
    ),
    reject: (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M9 9l6 6M15 9l-6 6" />
      </svg>
    ),
    trash: (
      <svg {...common}>
        <path d="M3 6h18" />
        <path d="M8 6V4h8v2" />
        <path d="M19 6l-1 15H6L5 6" />
        <path d="M10 11v6M14 11v6" />
      </svg>
    ),
    edit: (
      <svg {...common}>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
      </svg>
    ),
    export: (
      <svg {...common}>
        <path d="M12 3v12" />
        <path d="M7 10l5 5 5-5" />
        <path d="M4 21h16" />
      </svg>
    ),
    search: (
      <svg {...common}>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    ),
  };

  return icons[name] || icons.user;
}

export default function Approvals() {
  const {
  approvals: requests,
  setApprovals: setRequests,
  } = useSchool();

  const [tab, setTab] = useState("all");
  const [status, setStatus] = useState("All Status");
  const [search, setSearch] = useState("");
  const [editModal, setEditModal] = useState(false);

const [editForm, setEditForm] = useState({
  id: null,
  reason: "",
  type: "",
  status: "Pending",
});

  const saveRequests = (next) => {
    setRequests(next);
    localStorage.setItem("approvalRequests", JSON.stringify(next));
  };

  const filtered = useMemo(() => {
    return requests.filter((item) => {
      const tabMatch =
        tab === "all" || item.status.toLowerCase() === tab.toLowerCase();

      const statusMatch = status === "All Status" || item.status === status;

      const searchMatch = `${item.name} ${item.role} ${item.reason} ${item.type}`
        .toLowerCase()
        .includes(search.toLowerCase());

      return tabMatch && statusMatch && searchMatch;
    });
  }, [requests, tab, status, search]);

  const approved = requests.filter((r) => r.status === "Approved").length;
  const pending = requests.filter((r) => r.status === "Pending").length;
  const rejected = requests.filter((r) => r.status === "Rejected").length;

  const changeStatus = (id, newStatus) => {
    const next = requests.map((r) =>
      r.id === id ? { ...r, status: newStatus } : r
    );
    saveRequests(next);
    alert(`Request ${newStatus}`);
  };

  const deleteRequest = (id) => {
    if (!window.confirm("Delete this request?")) return;
    saveRequests(requests.filter((r) => r.id !== id));
  };
const editRequest = (item) => {
  setEditForm({
    id: item.id,
    reason: item.reason,
    type: item.type,
    status: item.status,
  });
  setEditModal(true);
};

  const exportExcel = () => {
    const header = ["Name", "Role", "Reason", "Type", "Date", "Status"];
    const rows = filtered.map((r) => [
      r.name,
      r.role,
      r.reason,
      r.type,
      r.date,
      r.status,
    ]);

    const csv = [header, ...rows]
      .map((row) => row.map((v) => `"${v}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "approvals.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  };
  
  return (
    <div className="approvalsPage">

      {editModal && (
  <div className="modal">
    <form
      className="commModal"
      onSubmit={(e) => {
        e.preventDefault();

        if (!editForm.reason.trim()) {
          alert("Reason is required");
          return;
        }

        const next = requests.map((r) =>
          r.id === editForm.id
            ? {
                ...r,
                reason: editForm.reason,
                type: editForm.type,
                status: editForm.status,
              }
            : r
        );

        saveRequests(next);
        setEditModal(false);
        alert("Request Updated Successfully");
      }}
    >
      <h2>Edit Request</h2>

      <label>Reason</label>
      <textarea
        value={editForm.reason}
        onChange={(e) =>
          setEditForm({ ...editForm, reason: e.target.value })
        }
      />

      <label>Type</label>
      <select
        value={editForm.type}
        onChange={(e) => setEditForm({ ...editForm, type: e.target.value })}
      >
        <option>Leave Request</option>
        <option>Attendance Edit</option>
        <option>Result Edit</option>
        <option>Certificate</option>
      </select>

      <label>Status</label>
      <select
        value={editForm.status}
        onChange={(e) =>
          setEditForm({ ...editForm, status: e.target.value })
        }
      >
        <option>Pending</option>
        <option>Approved</option>
        <option>Rejected</option>
      </select>

      <div className="modalBtns">
        <button
          type="button"
          className="cancelBtn"
          onClick={() => setEditModal(false)}
        >
          Cancel
        </button>

        <button type="submit" className="submitStudentBtn">
          Update
        </button>
      </div>
    </form>
  </div>
)}
      <div className="approvalTop">
        <div>
          <h1>Approvals</h1>
          <p>Manage leave, attendance edit and approval requests</p>
        </div>

        <button className="exportBtn" onClick={exportExcel}>
          <Icon name="export" />
          Export Excel
        </button>
      </div>

      <div className="approvalStats">
        <div className="statCard approved">
          <span><Icon name="checkCircle" /></span>
          <div>
            <h2>{approved}</h2>
            <p>Approve this week</p>
            <small>+12% vs last week</small>
          </div>
        </div>

        <div className="statCard pending">
          <span><Icon name="clock" /></span>
          <div>
            <h2>{pending}</h2>
            <p>Pending review</p>
            <small>{pending} new today</small>
          </div>
        </div>

        <div className="statCard rejected">
          <span><Icon name="trendDown" /></span>
          <div>
            <h2>{rejected}</h2>
            <p>Rejected this week</p>
            <small>-5% vs last week</small>
          </div>
        </div>
      </div>

      <div className="approvalTabs">
        <button className={tab === "all" ? "active" : ""} onClick={() => setTab("all")}>
          <Icon name="building" />
          All Request
        </button>

        <button className={tab === "pending" ? "active" : ""} onClick={() => setTab("pending")}>
          <Icon name="building" />
          Pending
        </button>
      </div>

      <div className="approvalFilters">
        <div className="approvalSearch">
          <Icon name="search" />
          <input
            placeholder="Search Student or roll no......"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="statusSelect">
          <Icon name="filter" />
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>All Status</option>
            <option>Pending</option>
            <option>Approved</option>
            <option>Rejected</option>
          </select>
        </div>
      </div>

      <div className="approvalList">
        {filtered.map((item) => (
          <div className="approvalRow" key={item.id}>
            <div className="approvalUser">
              <span className="avatarIcon"><Icon name="user" /></span>

              <div>
                <h3>
                  {item.name} <span>· {item.role}</span>
                </h3>
                <p>{item.reason}</p>
              </div>
            </div>

            <div className="approvalType">
              <Icon name="user" />
              {item.type}
            </div>

            <div className="approvalDate">
              <Icon name="calendar" />
              {item.date}
            </div>

            <span className={`statusBadge ${(item.status || "pending").toLowerCase()}`}>
              {item.status || "Pending"}
            </span>     
            <div className="approvalActions">
              <button className="editBtn" onClick={() => editRequest(item)}>
                <Icon name="edit" />
              </button>

              {item.status === "Pending" && (
                <>
                  <button
                    className="approveBtn"
                    onClick={() => changeStatus(item.id, "Approved")}
                  >
                    <Icon name="approve" />
                    Approve
                  </button>

                  <button
                    className="rejectBtn"
                    onClick={() => changeStatus(item.id, "Rejected")}
                  >
                    <Icon name="reject" />
                    Reject
                  </button>
                </>
              )}

              <button className="deleteBtn" onClick={() => deleteRequest(item.id)}>
                <Icon name="trash" />
              </button>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="emptyApproval">No approval requests found</div>
        )}
      </div>
    </div>
  );
}