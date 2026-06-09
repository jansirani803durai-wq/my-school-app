import { useMemo, useState } from "react";
import { useSchool } from "../context/SchoolContext.jsx";
function Icon({ type }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const icons = {
    megaphone: (
      <svg {...common}>
        <path d="m3 11 18-5v12L3 13v-2Z" />
        <path d="M11.6 16.8a3 3 0 0 1-5.8-1.6" />
      </svg>
    ),
    bell: (
      <svg {...common}>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M13.7 21a2 2 0 0 1-3.4 0" />
      </svg>
    ),
    radio: (
      <svg {...common}>
        <path d="M4.9 19a10 10 0 0 1 0-14" />
        <path d="M7.8 16.2a6 6 0 0 1 0-8.4" />
        <circle cx="12" cy="12" r="2" />
        <path d="M16.2 7.8a6 6 0 0 1 0 8.4" />
        <path d="M19.1 5a10 10 0 0 1 0 14" />
      </svg>
    ),
    plus: (
      <svg {...common}>
        <path d="M12 5v14M5 12h14" />
      </svg>
    ),
    edit: (
      <svg {...common}>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
      </svg>
    ),
    trash: (
      <svg {...common}>
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6l-1 14H6L5 6" />
        <path d="M10 11v6M14 11v6M9 6V4h6v2" />
      </svg>
    ),
    users: (
      <svg {...common}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      </svg>
    ),
    mail: (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
    sms: (
      <svg {...common}>
        <path d="M21 15a4 4 0 0 1-4 4H7l-4 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z" />
      </svg>
    ),
    send: (
      <svg {...common}>
        <path d="m22 2-7 20-4-9-9-4 20-7Z" />
        <path d="M22 2 11 13" />
      </svg>
    ),
    calendar: (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    ),
  };

  return icons[type] || icons.megaphone;
}

const defaultAnnouncements = [
  {
    id: 1,
    title: "Annual sports Day 2026",
    priority: "High",
    status: "Published",
    audience: "Everyone",
    date: "2026-04-10",
    author: "principal Johnson",
    expires: "2026-04-25",
    content:
      "We are excited to announce our annual sports day on April 25th, All students are encouraged to participate in atleast one event. Practice Sessions start from Monday.",
  },
  {
    id: 2,
    title: "Parent teacher conference schedula",
    priority: "Medium",
    status: "Published",
    audience: "Parent, Staff",
    date: "2026-04-08",
    author: "Admin office",
    expires: "2026-04-20",
    content:
      "The parent teacher conference is scheduled for April 20th. Please book your slot via the parent portal. Sessions run from 9AM to 5PM.",
  },
  {
    id: 3,
    title: "Library Book Return Reminder",
    priority: "Low",
    status: "Published",
    audience: "Student",
    date: "2026-04-08",
    author: "Library staff",
    expires: "2026-04-18",
    content:
      "Students are requested to return library books before the due date to avoid late fee.",
  },
];

const defaultNotifications = [
  {
    id: 1,
    group: "Today",
    title: "New Admission Request",
    message: "A new admission request has been submitted for Grade 5",
    time: "08.30AM",
    type: "info",
  },
  {
    id: 2,
    group: "Today",
    title: "Fee payment overdue",
    message: "12 students have overdue fee payments",
    time: "07.15AM",
    type: "warn",
  },
  {
    id: 3,
    group: "Today",
    title: "Attendance Alert",
    message: "Attendance below 75% for 5 students this week.",
    time: "09.00AM",
    type: "warn",
  },
  {
    id: 4,
    group: "Yesterday",
    title: "System update",
    message: "A new admission request has been submitted for Grade 5",
    time: "08.30AM",
    type: "info",
  },
  {
    id: 5,
    group: "Yesterday",
    title: "New exam schedule posted",
    message: "12 students have overdue fee payments",
    time: "07.15AM",
    type: "info",
  },
  {
    id: 6,
    group: "Earlier",
    title: "Student Fee payment Received",
    message: "Liam smith paid $5,200 tuition fee for term 1",
    time: "07.15AM",
    type: "success",
  },
];

export default function Communication() {
  const [tab, setTab] = useState("announcements");

  const { announcements, setAnnouncements } = useSchool();

  const [notifications, setNotifications] = useState(() => {
    return JSON.parse(localStorage.getItem("notifications")) || defaultNotifications;
  });

  const [broadcasts, setBroadcasts] = useState(() => {
    return JSON.parse(localStorage.getItem("broadcasts")) || [];
  });

  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    audience: "Everyone",
    priority: "Medium",
    content: "",
    date: "",
    expires: "",
    author: "Admin office",
  });

  const [broadcast, setBroadcast] = useState({
    channel: "Email",
    group: "All Students",
    subject: "",
    message: "",
  });

  const saveActivities = (title) => {
    const old = JSON.parse(localStorage.getItem("dashboardActivities")) || [];
    const item = {
      id: Date.now(),
      title,
      user: "Admin office",
      time: new Date().toLocaleString(),
    };
    localStorage.setItem("dashboardActivities", JSON.stringify([item, ...old].slice(0, 10)));
    window.dispatchEvent(new Event("dashboardUpdate"));
  };

  const addNotification = (title, message, type = "info") => {
    const item = {
      id: Date.now(),
      group: "Today",
      title,
      message,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      type,
    };
    const updated = [item, ...notifications];
    setNotifications(updated);
    localStorage.setItem("notifications", JSON.stringify(updated));
  };

  const filteredAnnouncements = useMemo(() => {
    return announcements.filter((a) =>
      `${a.title} ${a.content} ${a.priority} ${a.audience}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [announcements, search]);

  const openAdd = () => {
    setEditId(null);
    setForm({
      title: "",
      audience: "Everyone",
      priority: "Medium",
      content: "",
      date: "",
      expires: "",
      author: "Admin office",
    });
    setModal(true);
  };

  const openEdit = (item) => {
    setEditId(item.id);
    setForm(item);
    setModal(true);
  };

  const deleteAnnouncement = (id) => {
    if (confirm("Delete this announcement?")) {
      const updated = announcements.filter((a) => a.id !== id);
      setAnnouncements(updated);
      localStorage.setItem("announcements", JSON.stringify(updated));
      saveActivities("Announcement deleted");
      addNotification("Announcement Deleted", "One announcement has been removed", "warn");
    }
  };

  const submitAnnouncement = (e) => {
  e.preventDefault();

  const today = new Date().toISOString().slice(0, 10);

  if (!form.title.trim()) return alert("Title is required");
  if (!form.content.trim()) return alert("Content is required");
  if (!form.date) return alert("Publish date is required");
  if (!form.expires) return alert("Expiry date is required");

  if (form.date > today) {
    return alert("Publish date cannot be a future date");
  }

  if (form.expires < form.date) {
    return alert("Expiry date cannot be before publish date");
  }

  const item = {
    ...form,
    id: editId || Date.now(),
    status: "Published",
  };

  const updated = editId
    ? announcements.map((a) => (a.id === editId ? item : a))
    : [item, ...announcements];

  setAnnouncements(updated);
  localStorage.setItem("announcements", JSON.stringify(updated));

  saveActivities(editId ? "Announcement updated" : `${form.title} announcement Published`);
  addNotification(editId ? "Announcement Updated" : "New Announcement Published", form.title, "success");

  alert(editId ? "Updated Successfully" : "Published Successfully");

  setModal(false);
  setEditId(null);
};
  const sendBroadcast = (e) => {
    e.preventDefault();

    if (!broadcast.subject || !broadcast.message) {
      alert("Please enter subject and message");
      return;
    }

    const item = {
      id: Date.now(),
      ...broadcast,
      sentAt: new Date().toLocaleString(),
      recipients:
        broadcast.group === "All Students"
          ? 512
          : broadcast.group === "All Parents"
          ? 248
          : broadcast.group === "All Staff"
          ? 47
          : 32,
    };

    const updated = [item, ...broadcasts];

    setBroadcasts(updated);
    localStorage.setItem("broadcasts", JSON.stringify(updated));

    saveActivities(`${broadcast.channel} broadcast sent to ${broadcast.group}`);
    addNotification("Broadcast Sent", broadcast.subject, "success");

    alert("Broadcast Sent Successfully");

    setBroadcast({
      channel: "Email",
      group: "All Students",
      subject: "",
      message: "",
    });
  };

  const exportExcel = () => {
    let header = [];
    let data = [];

    if (tab === "announcements") {
      header = ["Title", "Priority", "Status", "Audience", "Date", "Author", "Expires", "Content"];
      data = announcements.map((a) => [
        a.title,
        a.priority,
        a.status,
        a.audience,
        a.date,
        a.author,
        a.expires,
        a.content,
      ]);
    } else if (tab === "notifications") {
      header = ["Group", "Title", "Message", "Time", "Type"];
      data = notifications.map((n) => [n.group, n.title, n.message, n.time, n.type]);
    } else {
      header = ["Channel", "Group", "Subject", "Message", "Recipients", "Sent At"];
      data = broadcasts.map((b) => [b.channel, b.group, b.subject, b.message, b.recipients, b.sentAt]);
    }

    const csv = [header, ...data]
      .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `communication-${tab}.csv`;
    a.click();

    URL.revokeObjectURL(url);
    alert("Exported Successfully");
  };

  return (
    <div className="communicationPage">
      <div className="communicationTop">
        <div>
          <h1>Communication</h1>
          <p>Announcements, notifications and broadcasts</p>
        </div>

        <div className="communicationActions">
         

          <button className="blueBtn" onClick={openAdd}>
            <Icon type="plus" />
            New Announcement
          </button>
        </div>
      </div>

      <div className="commTabs">
        <button className={tab === "announcements" ? "active" : ""} onClick={() => setTab("announcements")}>
          <Icon type="megaphone" />
          Announcements
        </button>

        <button className={tab === "notifications" ? "active" : ""} onClick={() => setTab("notifications")}>
          <Icon type="bell" />
          Notifications
        </button>

        <button className={tab === "broadcast" ? "active" : ""} onClick={() => setTab("broadcast")}>
          <Icon type="radio" />
          Broadcast
        </button>
      </div>

      {tab === "announcements" && (
        <>
          

          <div className="announcementList">
            {filteredAnnouncements.map((item) => (
              <div className={`announcementCard ${item.priority.toLowerCase()}`} key={item.id}>
                <div className="announcementHead">
                  <div>
                    <h2>
                      {item.title}
                      <span className={`priorityBadge ${item.priority.toLowerCase()}`}>
                        {item.priority}
                      </span>
                      <span className="publishedBadge">{item.status}</span>
                    </h2>
                  </div>

                  <div className="commCardActions">
                    <button onClick={() => openEdit(item)}>
                      <Icon type="edit" />
                    </button>

                    <button className="red" onClick={() => deleteAnnouncement(item.id)}>
                      <Icon type="trash" />
                    </button>
                  </div>
                </div>

                <p>{item.content}</p>

                <div className="announcementMeta">
                  <span>♙ {item.audience}</span>
                  <span>▣ {item.date}</span>
                  <span>By {item.author}</span>
                  <span>◷ Expires {item.expires}</span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === "notifications" && (
        <div className="notificationCard">
          {["Today", "Yesterday", "Earlier"].map((group) => (
            <div className="notificationGroup" key={group}>
              <h2>{group}</h2>

              {notifications
                .filter((n) => n.group === group)
                .map((n) => (
                  <div className="notificationRow" key={n.id}>
                    <span className={`notifyIcon ${n.type}`}>
                      {n.type === "warn" ? "!" : n.type === "success" ? "✓" : "i"}
                    </span>

                    <div>
                      <h3>{n.title}</h3>
                      <p>{n.message}</p>
                    </div>

                    <b>{n.time}</b>
                  </div>
                ))}
            </div>
          ))}
        </div>
      )}

      {tab === "broadcast" && (
        <div className="broadcastGrid">
          <form className="broadcastForm" onSubmit={sendBroadcast}>
            <h2>
              <Icon type="radio" />
              Send Broadcast
            </h2>

            <h3>Broadcast channel</h3>

            <div className="channelGrid">
              {["Email", "SMS", "Email & SMS"].map((ch) => (
                <button
                  type="button"
                  key={ch}
                  className={broadcast.channel === ch ? "selected" : ""}
                  onClick={() => setBroadcast({ ...broadcast, channel: ch })}
                >
                  <Icon type={ch === "SMS" ? "sms" : "mail"} />
                  <b>{ch}</b>
                  <small>
                    {ch === "Email"
                      ? "Send rich HTML email"
                      : ch === "SMS"
                      ? "Send SMS to phone numbers"
                      : "Multi channel broadcast"}
                  </small>
                </button>
              ))}
            </div>

            <h3>Recipient Group</h3>

            <div className="recipientGrid">
              {[
                ["All Students", 512],
                ["All Parents", 248],
                ["All Staff", 47],
                ["Specific class", 32],
              ].map(([name, count]) => (
                <button
                  type="button"
                  key={name}
                  className={broadcast.group === name ? "selected" : ""}
                  onClick={() => setBroadcast({ ...broadcast, group: name })}
                >
                  <Icon type="users" />
                  <span>{name}</span>
                  <b>{count}</b>
                </button>
              ))}
            </div>

            <label>Subject</label>
            <input
              placeholder="Eg Term 2 Fee Reminder"
              value={broadcast.subject}
              onChange={(e) => setBroadcast({ ...broadcast, subject: e.target.value })}
            />

            <label>Message</label>
            <textarea
              placeholder="Write your message........."
              value={broadcast.message}
              onChange={(e) => setBroadcast({ ...broadcast, message: e.target.value })}
            />

            <button className="blueBtn sendBroadcastBtn" type="submit">
              <Icon type="send" />
              Send Broadcast
            </button>
          </form>

          <div className="broadcastStats">
            <h2>
              <Icon type="radio" />
              Stats Broadcast
            </h2>

            <div className="broadcastStat green">
              <span><Icon type="users" /></span>
              <h3>512+</h3>
              <p>Recipients</p>
            </div>

            <div className="broadcastStat blue">
              <span>↑</span>
              <h3>{broadcasts.reduce((a, b) => a + Number(b.recipients || 0), 807)}</h3>
              <p>Total Sent</p>
            </div>

            <div className="broadcastStat purple">
              <span><Icon type="mail" /></span>
              <h3>{broadcasts.filter((b) => b.channel.includes("Email")).length + 3}</h3>
              <p>Email</p>
            </div>

            <div className="broadcastStat orange">
              <span><Icon type="sms" /></span>
              <h3>{broadcasts.filter((b) => b.channel.includes("SMS")).length + 1}</h3>
              <p>SMS</p>
            </div>
          </div>
        </div>
      )}

      {modal && (
        <div className="modal">
          <form className="commModal" onSubmit={submitAnnouncement}>
            <h2>{editId ? "Edit" : "New"} Announcement</h2>

            <label>Title</label>
            <input
              placeholder="Eg sports day"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />

            <div className="formGrid">
              <label>
                Target Audience
                <select
                  value={form.audience}
                  onChange={(e) => setForm({ ...form, audience: e.target.value })}
                >
                  <option>Everyone</option>
                  <option>Student</option>
                  <option>Parent, Staff</option>
                  <option>Teachers</option>
                </select>
              </label>

              <label>
                Priority
                <select
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                >
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </label>
            </div>

            <label>Content</label>
            <textarea
              placeholder="Write your announcement content here..."
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
            />

            <div className="formGrid">
              <label>
                Publish Date
                <input
  type="date"
  max={new Date().toISOString().slice(0, 10)}
  value={form.date}
  onChange={(e) => setForm({ ...form, date: e.target.value })}
/>
            
              </label>

              <label>
                Expire Date
                <input
  type="date"
  min={form.date}
  value={form.expires}
  onChange={(e) => setForm({ ...form, expires: e.target.value })}
/>
              </label>
            </div>

            <div className="modalBtns">
              <button type="button" className="cancelBtn" onClick={() => setModal(false)}>
                Cancel
              </button>

              <button type="submit" className="submitStudentBtn">
                Publish
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}