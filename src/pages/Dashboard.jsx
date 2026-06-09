import { useEffect, useState } from "react";
import { Icon } from "../components/Icons.jsx";
import { useSchool } from "../context/SchoolContext.jsx";
import {
  activities,
  approvals as defaultApprovals,
} from "../data/defaultData.js";

function Stat({ icon, num, title, sub, growth, green }) {
  return (
    <div className={`stat ${green ? "green" : ""}`}>
      <div className="statIcon">
        <Icon name={icon} />
      </div>

      <span className="growth">
        <Icon name="trend" size={14} /> {growth}
      </span>

      <h2>{num}</h2>

      <p>
        {title}
        <br />
        {sub}
      </p>
    </div>
  );
}

export default function Dashboard({ setActive }) {
  const [modal, setModal] = useState("");

  const {
    students,
    approvals,
    setApprovals,
    attendance,
    fees,
    announcements,
    documents,
  } = useSchool();

  const totalRevenue =
    fees?.filter((f) => f.status === "Paid")
      .reduce((sum, f) => sum + Number(f.amount || 0), 0) || 0;

  const action = (id, status) => {
    setApprovals((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status } : a
      )
    );
  };

  return (
    <div className="dashboard">
      <div className="dashHead">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome Back, Elena Here’s What’s happening today.</p>
        </div>

        <div className="headBtns">
          <button
              onClick={() => setActive("User Management")}
              className="addBtn"
            >
            <Icon name="plus" /> Add Student
          </button>

          <button
            onClick={() => setActive("Communication")}
            className="blueBtn"
          >
            <Icon name="bell" /> New Announcement
          </button>
        </div>
      </div>

      <div className="stats">
        <Stat
  icon="logo"
  num={students.length}
  title="Total Students"
  sub="Enrolled this year"
  growth="+3.5%"
/>

<Stat
  icon="users"
  num="85"
  title="Total Staff"
  sub="Active employees"
  growth="+1.2%"
/>

<Stat
  icon="book"
  num={attendance.length}
  title="Attendance Records"
  sub="Student attendance"
  growth="+0.8%"
  green
/>

<Stat
  icon="rupee"
  num={`₹${totalRevenue}`}
  title="Total Revenue"
  sub="Collected fees"
  growth="+5.1%"
/>
      </div>

      <div className="charts">
        <div className="card chartCard">
          <h2>Attendance overview</h2>
          <p>Last 7 days across all classes</p>

          <div className="linePanel">
            <div className="yLabels">
              <b>100%</b>
              <b>75%</b>
              <b>50%</b>
              <b>25%</b>
              <b>0%</b>
            </div>

            <svg className="lineSvg" viewBox="0 0 480 280">
              <line x1="55" y1="25" x2="55" y2="225" stroke="#222" />
              <line x1="55" y1="225" x2="450" y2="225" stroke="#222" />

              {[35, 85, 135, 185].map((y, i) => (
                <line
                  key={i}
                  x1="55"
                  x2="450"
                  y1={y}
                  y2={y}
                  stroke="#d9d9d9"
                  strokeDasharray="4"
                />
              ))}

              <path
                d="M70 165 C105 165 105 155 135 154 C170 150 170 80 215 84 C250 90 255 130 290 128 C330 123 320 70 360 75 C400 82 390 118 420 113 C440 106 435 45 455 42"
                fill="none"
                stroke="#2f43d4"
                strokeWidth="5"
              />

              <g fill="#2f43d4">
                {[
                  [70, 165],
                  [135, 154],
                  [215, 84],
                  [290, 128],
                  [360, 75],
                  [420, 113],
                  [455, 42],
                ].map(([x, y]) => (
                  <circle
                    key={x}
                    cx={x}
                    cy={y}
                    r="5"
                    stroke="white"
                    strokeWidth="3"
                  />
                ))}
              </g>
            </svg>

            <div className="xDays">
              <b>Mon</b>
              <b>Tue</b>
              <b>Wed</b>
              <b>Thu</b>
              <b>Fri</b>
              <b>Sat</b>
              <b>Sun</b>
            </div>
          </div>
        </div>

        <div className="card chartCard">
          <h2>Fee collection</h2>
          <p>Monthly collection K</p>

          <div className="barPanel">
            {[40, 68, 60, 45, 92, 48].map((h, i) => (
              <div className="barWrap" key={i}>
                <div className="barBg">
                  <div
                    className="barFill"
                    style={{ height: h + "%" }}
                  ></div>
                </div>

                <span>
                  {["Jan", "Feb", "Mar", "Apr", "May", "Jun"][i]}
                </span>
              </div>
            ))}
          </div>

          <div className="legend">
            <span></span>Collected
          </div>
        </div>
      </div>

      <div className="bottomCards">
        <div className="card smallCard">
          <h2>Recent Activity</h2>
          <p>Live update from today</p>

          {activities.map((a, i) => (
            <div className="activity" key={i}>
              <span>
                <Icon name={a[0]} size={22} />
              </span>

              <div>
                <b>{a[1]}</b>
                <small>
                  <em>{a[2]}</em> {a[3]}
                </small>
              </div>
            </div>
          ))}
        </div>

        <div className="card smallCard">
          <h2>
            Alert <label>4 New</label>
          </h2>

          <p>4 unread notifications</p>

          <div className="alert">
            <Icon name="bell" />

            <div>
              <b>New Admission Request</b>
              <span>
                A New admission request has been submitted for Grade 5
              </span>
            </div>
          </div>

          <div className="alert">
            <Icon name="bell" />

            <div>
              <b>Approval Request</b>
              <span>Sarah Connor submitted a leave request.</span>
            </div>
          </div>

          <div className="alert warn">
            <Icon name="warn" />

            <div>
              <b>Fee payment overdue</b>
              <span>12 Students have overdue fee payments.</span>
            </div>
          </div>

          <div className="alert warn">
            <Icon name="warn" />

            <div>
              <b>Attendance Alert</b>
              <span>
                Attendance below 75% for 5 students this week.
              </span>
            </div>
          </div>
        </div>

        <div className="card smallCard">
          <h2>
            Pending Approvals{" "}
            <label className="count">
              {
              approvals.filter(
                (a) => a.status === "Pending"
              ).length
              } 
            </label>
          </h2>

          <p>Require your action</p>

          {approvals.map((a) => (
            <div className="approval" key={a.id}>
              <b>{a.name}</b>

              <label
                className={
                  a.status === "Approved"
                    ? "approvedTag"
                    : a.status === "Rejected"
                    ? "rejectedTag"
                    : ""
                }
              >
                {a.status || a.type}
              </label>

              <span>{a.text}</span>

              <div>
                {a.status !== "Approved" && (
                  <button onClick={() => action(a.id, "Approved")}>
                    <Icon name="check" size={17} /> Approve
                  </button>
                )}

                {a.status !== "Rejected" && (
                  <button
                    onClick={() => action(a.id, "Rejected")}
                    className="reject"
                  >
                    <Icon name="x" size={17} /> Reject
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {modal && (
        <div className="modal">
          <div className="modalBox">
            <button
              className="modalClose"
              onClick={() => setModal("")}
            >
              <Icon name="close" />
            </button>

            <h2>
              {modal === "student" ? "Add Student" : "New Announcement"}
            </h2>

            <input
              placeholder={
                modal === "student"
                  ? "Student Name"
                  : "Announcement title"
              }
            />

            <input
              placeholder={
                modal === "student" ? "Grade / Class" : "Message"
              }
            />

            <button onClick={() => setModal("")} className="blueBtn">
              Submit
            </button>
          </div>
        </div>
      )}
    </div>
  );
}