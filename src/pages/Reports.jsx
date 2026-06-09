import { useMemo, useState } from "react";
import { useSchool } from "../context/SchoolContext.jsx";

const defaultReports = {
  academic: [
    { id: 1, subject: "Maths", avg: 78, pass: 96, fail: 4, grade: "Grade 3" },
    { id: 2, subject: "English", avg: 73, pass: 90, fail: 10, grade: "Grade 4" },
    { id: 3, subject: "History", avg: 68, pass: 93, fail: 7, grade: "Grade 5" },
    { id: 4, subject: "Arts", avg: 90, pass: 88, fail: 12, grade: "Grade 6" },
    { id: 5, subject: "PE", avg: 95, pass: 86, fail: 14, grade: "Grade 7" },
    { id: 6, subject: "Science", avg: 82, pass: 92, fail: 8, grade: "Grade 8" },
  ],
  financial: [
    { id: 1, month: "Jan", collection: 39 },
    { id: 2, month: "Feb", collection: 65 },
    { id: 3, month: "Mar", collection: 58 },
    { id: 4, month: "Apr", collection: 42 },
    { id: 5, month: "May", collection: 88 },
    { id: 6, month: "Jun", collection: 45 },
    { id: 7, month: "Jul", collection: 62 },
    { id: 8, month: "Aug", collection: 55 },
    { id: 9, month: "Sep", collection: 85 },
    { id: 10, month: "Oct", collection: 65 },
    { id: 11, month: "Nov", collection: 65 },
    { id: 12, month: "Dec", collection: 78 },
  ],
  attendance: [
    { id: 1, month: "Aug", students: 92, staff: 89 },
    { id: 2, month: "Sep", students: 88, staff: 85 },
    { id: 3, month: "Oct", students: 95, staff: 91 },
    { id: 4, month: "Nov", students: 87, staff: 84 },
    { id: 5, month: "Dec", students: 79, staff: 76 },
    { id: 6, month: "Jan", students: 96, staff: 92 },
    { id: 7, month: "Feb", students: 90, staff: 88 },
    { id: 8, month: "Mar", students: 93, staff: 90 },
    { id: 9, month: "Apr", students: 89, staff: 86 },
  ],
};

const classAttendance = [
  { id: 1, grade: "Grade 3", rate: 95 },
  { id: 2, grade: "Grade 4", rate: 90 },
  { id: 3, grade: "Grade 5", rate: 93 },
  { id: 4, grade: "Grade 6", rate: 92 },
  { id: 5, grade: "Grade 7", rate: 86 },
  { id: 6, grade: "Grade 8", rate: 94 },
];

const weeklyAttendance = [
  { id: 1, day: "Mon", value: 48 },
  { id: 2, day: "Tue", value: 52 },
  { id: 3, day: "Wed", value: 75 },
  { id: 4, day: "Thu", value: 62 },
  { id: 5, day: "Fri", value: 82 },
  { id: 6, day: "Sat", value: 68 },
  { id: 7, day: "Sun", value: 90 },
];

function Icon({ name }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const icons = {
    academic: (
      <svg {...common}>
        <path d="M12 3L2 8L12 13L22 8L12 3Z" />
        <path d="M6 10V15C6 17 9 19 12 19C15 19 18 17 18 15V10" />
      </svg>
    ),

    financial: (
      <svg {...common}>
        <path d="M12 2V22" />
        <path d="M17 6H9.5C8 6 7 7 7 9C7 11 8 12 10 12H14C16 12 17 13 17 15C17 17 16 18 14 18H7" />
      </svg>
    ),

    attendance: (
      <svg {...common}>
        <circle cx="9" cy="7" r="3" />
        <path d="M3 19C3 15.5 5.5 13 9 13C12.5 13 15 15.5 15 19" />
        <circle cx="18" cy="8" r="2" />
      </svg>
    ),

    export: (
      <svg {...common}>
        <path d="M12 3V16" />
        <path d="M7 11L12 16L17 11" />
        <path d="M4 21H20" />
      </svg>
    ),

    calendar: (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M8 2V6" />
        <path d="M16 2V6" />
        <path d="M3 10H21" />
      </svg>
    ),

    check: (
      <svg {...common}>
        <path d="M20 6L9 17L4 12" />
      </svg>
    ),

    alert: (
      <svg {...common}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8V13" />
        <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),

    trend: (
      <svg {...common}>
        <path d="M3 17L9 11L13 15L21 7" />
        <path d="M15 7H21V13" />
      </svg>
    ),
  };

  return icons[name] || icons.academic;
}


export default function Reports() {
  const { students, attendance, fees } = useSchool();
  const [tab, setTab] = useState("attendance");
  const [search, setSearch] = useState("");

  const reports = defaultReports;
  const currentData = reports[tab];

  const filteredData = useMemo(() => {
    return currentData.filter((item) =>
      Object.values(item).join(" ").toLowerCase().includes(search.toLowerCase())
    );
  }, [currentData, search]);

  const stats = useMemo(() => {
    if (tab === "academic") {
      return [
        ["81.2%", "Overall Average", "2.3% increased vs last term", "calendar"],
        ["92.6%", "Pass Rate", "1.8% increased vs last term", "calendar"],
        ["Olivia W.", "Top Score", "Avg 96.4%", "calendar"],
        ["14", "Risk students", "Below 60% avg", "calendar"],
      ];
    }

    if (tab === "financial") {
      return [
        ["$525k", "Total Collected", "8.2% vs last year", "financial"],
        ["$48k", "Pending dues", "24 students", "alert"],
        ["$25k", "Overdue Amounts", "12 Overdue", "trend"],
      ];
    }

    return [
      ["91.2%", "Overall Attendance", "1.5% vs last month", "attendance"],
      ["75%", "Present Rate", "Avg across all classes", "check"],
      ["12%", "Absent Rate", "0.8% vs last month", "alert"],
      ["8%", "Late Arrivals", "Flagged this term", "trend"],
    ];
  }, [tab]);

  const exportExcel = () => {
    const header = Object.keys(filteredData[0] || {});
    const csv = [
      header.join(","),
      ...filteredData.map((row) =>
        header.map((key) => `"${String(row[key]).replaceAll('"', '""')}"`).join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${tab}-report.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
    alert("Exported Successfully");
  };

  return (
    <div className="reportsPage">
      <div className="reportsTop">
        <div>
          <h1>Report & Analysis</h1>
          <p>Comprehensive school performance insights and export tools</p>
        </div>

        <button className="whiteBtn exportBtn" onClick={exportExcel}>
          <Icon name="export" />
          Export Excel
        </button>
      </div>

      <div className="reportTabs">
        <button
          className={tab === "academic" ? "active" : ""}
          onClick={() => setTab("academic")}
        >
          <Icon name="academic" />
          Academic Reports
        </button>

        <button
          className={tab === "financial" ? "active" : ""}
          onClick={() => setTab("financial")}
        >
          <Icon name="financial" />
          Financial Reports
        </button>

        <button
          className={tab === "attendance" ? "active" : ""}
          onClick={() => setTab("attendance")}
        >
          <Icon name="attendance" />
          Attendance Analysis
        </button>
      </div>

      <div className={`reportStats ${tab}`}>
        {stats.map((item, index) => (
          <div className="reportStat" key={index}>
            <span className="statIcon">
              <Icon name={item[3]} />
            </span>
            <div>
              <h2>{item[0]}</h2>
              <p>{item[1]}</p>
              <small>{item[2]}</small>
            </div>
          </div>
        ))}
      </div>

      
      {tab === "academic" && (
        <div className="reportGrid">
          <div className="reportCard big">
            <h2>Subject Wise Average performance</h2>
            <BarChart data={filteredData} labelKey="subject" valueKey="avg" legend="Avg" />
          </div>

          <div className="reportCard big">
            <h2>Pass/Fail rate by grade</h2>
            <StackBarChart data={filteredData} />
          </div>
        </div>
      )}

      {tab === "financial" && (
        <div className="reportGrid">
          <div className="reportCard big">
            <h2>Monthly collection Fee 2026</h2>
            <BarChart
              data={filteredData}
              labelKey="month"
              valueKey="collection"
              legend="Avg"
            />
          </div>

          <div className="reportCard small">
            <h2>Fee by Category</h2>
            <PieChart />
          </div>
        </div>
      )}

      {tab === "attendance" && (
        <div className="reportGrid">
          <div className="reportCard big">
            <h2>Monthly Attendance Students vs Staff</h2>
            <LineChart data={filteredData} />
          </div>

          <div className="reportCard small">
            <h2>Attendance breakdown</h2>
            <DonutChart />
          </div>

          <div className="reportCard big">
            <h2>Attendance Rate by class</h2>
            <BarChart
              data={classAttendance}
              labelKey="grade"
              valueKey="rate"
              legend="Attendance"
            />
          </div>

          <div className="reportCard big">
            <h2>Weekly Attendance distribution</h2>
            <TriangleChart data={weeklyAttendance} />
          </div>
        </div>
      )}
    </div>
  );
}

function BarChart({ data, labelKey, valueKey, legend }) {
  return (
    <div className="simpleChart">
      <div className="yAxis">
        <span>100</span>
        <span>80</span>
        <span>60</span>
        <span>40</span>
        <span>20</span>
        <span>0</span>
      </div>

      <div className="barArea">
        {data.map((item) => (
          <div className="barItem" key={item.id}>
            <div className="barTrack">
              <div className="bar" style={{ height: `${item[valueKey]}%` }} />
            </div>
            <p>{item[labelKey]}</p>
          </div>
        ))}
      </div>

      <div className="legend">
        <span></span> {legend}
      </div>
    </div>
  );
}

function StackBarChart({ data }) {
  return (
    <div className="simpleChart">
      <div className="yAxis">
        <span>100</span>
        <span>80</span>
        <span>60</span>
        <span>40</span>
        <span>20</span>
        <span>0</span>
      </div>

      <div className="stackArea">
        {data.map((item) => (
          <div className="stackItem" key={item.id}>
            <div className="stackTrack">
              <div className="stackPass" style={{ height: `${item.pass}%` }} />
              <div className="stackFail" style={{ height: `${item.fail}%` }} />
            </div>
            <p>{item.grade}</p>
          </div>
        ))}
      </div>

      <div className="legend">
        <span></span> Pass <span className="fail"></span> Fail
      </div>
    </div>
  );
}

function LineChart({ data }) {
  const studentPoints = data
    .map((item, index) => `${index * 90 + 40},${280 - item.students * 2.3}`)
    .join(" ");

  const staffPoints = data
    .map((item, index) => `${index * 90 + 40},${280 - item.staff * 2.3}`)
    .join(" ");

  return (
    <div className="lineChartBox">
      <svg viewBox="0 0 820 300" preserveAspectRatio="none">
        <line x1="40" y1="50" x2="40" y2="280" stroke="#dbe3ef" />
        <line x1="40" y1="280" x2="780" y2="280" stroke="#dbe3ef" />

        <polyline
          points={studentPoints}
          fill="none"
          stroke="#8878f7"
          strokeWidth="4"
        />

        <polyline
          points={staffPoints}
          fill="none"
          stroke="#fb8b8b"
          strokeWidth="4"
        />

        {data.map((item, index) => (
          <circle
            key={`student-${item.id}`}
            cx={index * 90 + 40}
            cy={280 - item.students * 2.3}
            r="5"
            fill="#fff"
            stroke="#8878f7"
            strokeWidth="3"
          />
        ))}

        {data.map((item, index) => (
          <circle
            key={`staff-${item.id}`}
            cx={index * 90 + 40}
            cy={280 - item.staff * 2.3}
            r="5"
            fill="#fff"
            stroke="#fb8b8b"
            strokeWidth="3"
          />
        ))}
      </svg>

      <div className="lineLabels">
        {data.map((item) => (
          <span key={item.id}>{item.month}</span>
        ))}
      </div>

      <div className="legend">
        <span></span> Students <span className="staff"></span> Staff
      </div>
    </div>
  );
}

function PieChart() {
  return (
    <div className="pieWrap">
      <div className="pieChartCss"></div>

      <div className="pieLegend">
        <p><span></span> Tuition</p>
        <p><span></span> Transport</p>
        <p><span></span> Activity</p>
        <p><span></span> Library</p>
        <p><span></span> Other</p>
      </div>
    </div>
  );
}

function DonutChart() {
  return (
    <div className="donutWrap">
      <div className="donutChartCss">
        <b>100</b>
      </div>

      <div className="pieLegend row">
        <p><span></span> Present</p>
        <p><span></span> Absent</p>
        <p><span></span> Late</p>
        <p><span></span> Excuse</p>
      </div>
    </div>
  );
}

function TriangleChart({ data }) {
  return (
    <div className="simpleChart triangleSimpleChart">
      <div className="yAxis">
        <span>100</span>
        <span>80</span>
        <span>60</span>
        <span>40</span>
        <span>20</span>
        <span>0</span>
      </div>

      <div className="triangleArea">
        {data.map((item) => (
          <div className="triangleItem" key={item.id}>
            <div
              className="triangleBar"
              style={{ height: `${item.value}%` }}
            ></div>
            <p>{item.day}</p>
          </div>
        ))}
      </div>

      <div className="legend">
        <span></span> Present
      </div>
    </div>
  );
}