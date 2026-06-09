
import { useMemo, useState } from "react";
import * as XLSX from "xlsx";
import "../TeacherDashboard.css";



function Icon({ name }) {
  const c = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" };
  const i = {
    logo:<svg {...c}><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/></svg>,
    dashboard:<svg {...c}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>,
    users:<svg {...c}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.8"/></svg>,
    cal:<svg {...c}><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 15l2 2 4-4"/></svg>,
    book:<svg {...c}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15Z"/></svg>,
    list:<svg {...c}><path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/></svg>,
    msg:<svg {...c}><path d="M21 15a4 4 0 0 1-4 4H7l-4 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z"/></svg>,
    search:<svg {...c}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>,
    bell:<svg {...c}><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>,
    cog:<svg {...c}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1-2 2-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V20h-4v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1-2-2 .1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H4v-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1 2-2 .1.1a1.7 1.7 0 0 0 1.8.3 1.7 1.7 0 0 0 1-1.5V4h4v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1 2 2-.1.1a1.7 1.7 0 0 0-.3 1.8 1.7 1.7 0 0 0 1.5 1h.1v4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>,
    out:<svg {...c}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>,
    edit:<svg {...c}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>,
    del:<svg {...c}><path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/></svg>,
    eye:<svg {...c}><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>,
    plus:<svg {...c}><path d="M12 5v14M5 12h14"/></svg>,
    down:<svg {...c}><path d="m6 9 6 6 6-6"/></svg>,
    save:<svg {...c}><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg>,
    upload:<svg {...c}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5M12 3v12"/></svg>
  };
  return i[name] || i.dashboard;
}
const img=(n)=>`https://i.pravatar.cc/100?img=${n}`;

const seedStudents=[
["Emma Watson","STU-2023-001","10-A",98,"Excellent","Grade A+",92,img(36)],
["Marcus Johnson","STU-2023-042","10-B",82,"Need Attention","Grade B",76,img(12)],
["Sophia Chen","STU-2023-118","10-A",100,"Excellent","Grade A",88,img(32)],
["Lucas Garcia","STU-2023-055","10-C",68,"At Risk","Grade C",58,img(15)],
["Olivia Smith","STU-2023-089","10-B",94,"Good","Grade A-",84,img(45)],
["Ethan Nguyen","STU-2023-201","10-A",88,"Need Attention","Grade B+",79,img(11)],
["Aarohi Patel","STU-2023-227","10-A",96,"Excellent","Grade A",90,img(25)],
["Daniel Rivera","STU-2023-238","10-B",71,"At Risk","Grade C+",64,img(13)],
["Layla Hassan","STU-2023-244","10-A",91,"Good","Grade B+",81,img(26)],
["Noah Tan","STU-2023-251","10-C",84,"Need Attention","Grade B",74,img(17)],
["Isabella Turner","STU-2023-263","10-A",97,"Excellent","Grade A+",95,img(29)],
["Rohan Mehta","STU-2023-271","10-B",86,"Need Attention","Grade B+",78,img(21)],
["Camila Torres","STU-2023-284","10-B",92,"Good","Grade A-",85,img(33)],
["Jamal Brown","STU-2023-291","10-C",65,"At Risk","Grade C",55,img(19)],
["Mia Park","STU-2023-304","10-D",95,"Excellent","Grade A",89,img(31)],
["Omar Khalid","STU-2023-319","10-B",80,"Need Attention","Grade B+",70,img(22)]
].map((s,i)=>({id:i+1,name:s[0],sid:s[1],cls:s[2],attendance:s[3],status:s[4],grade:s[5],score:s[6],avatar:s[7]}));

export default function TeacherDashboard({ onLogout=()=>{} }) {
  const [page,setPage]=useState("Dashboard");
  const [headerSearch, setHeaderSearch] = useState("");
  const [q,setQ]=useState("");
  const [cls,setCls]=useState("All Classes");
  const [showAI,setShowAI]=useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [aiTab,setAiTab]=useState("insights");
  const [modal,setModal]=useState(null);
  const [edit,setEdit]=useState(null);
  const [gradeData, setGradeData] = useState({});
  const [showEmoji, setShowEmoji] = useState(false);
  const [uploadFile, setUploadFile] = useState(null);
  const addNotification = (text) => {
  setNotifications(prev => [
    {
      id: Date.now(),
      text,
      read: false
    },
    ...prev
  ]);
};
  const [settingsForm, setSettingsForm] = useState({
  name: "Ms. Sarah Johnson",
  email: "Sarah.johnson@oakwood.edu",
  phone: "6390459849",
  subject: "Mathematics",
  department: "Science & Mathematics",
  bio: "Experienced mathematics teacher with 8 years in secondary education. passionate about making complex concepts accessible to all Students."
});

const [notifySettings, setNotifySettings] = useState({
  assignment: true,
  attendance: true,
  messages: true,
  grades: false
});

const [notifications, setNotifications] = useState([
  {
    id: 1,
    title: "New Assignment Submitted",
    text: "Emma Watson submitted Algebra Assignment",
    time: "5 min ago",
    read: false
  },
  {
    id: 2,
    title: "Attendance Alert",
    text: "Michael Johnson absent for 3 days",
    time: "20 min ago",
    read: false
  }
]);

const [showNotifications, setShowNotifications] = useState(false);
  const [studentSearch, setStudentSearch] = useState("");
  const [classes,setClasses]=useState([
    {id:1,grade:"Class 10-A",subject:"Mathematics",students:32,room:"Room 201",time:"Mon, Wed, Fri 9.00AM"},
    {id:2,grade:"Class 10-B",subject:"Mathematics",students:30,room:"Room 202",time:"Tue, Thurs 10.30AM"},
    {id:3,grade:"Class 10-C",subject:"Advanced Algebra",students:28,room:"Room 105",time:"Mon, Wed, 2.00pm"},
    {id:4,grade:"Class 10-D",subject:"Statistics",students:26,room:"Room 106",time:"Tues, thurs, fri 11.00AM"},
  ]);
  const [selectedClass, setSelectedClass] = useState(1);
  const [attendanceDate, setAttendanceDate] = useState("");
  const [examUnit, setExamUnit] = useState("Unit 3");
  const [examClass, setExamClass] = useState("10-A");
  const [publishModal, setPublishModal] = useState(false);
  const currentClass =
  classes.find((c) => c.id === Number(selectedClass)) || classes[0];
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [chatTab, setChatTab] = useState("All");
const [chatSearch,setChatSearch] = useState("");


const [selectedChat, setSelectedChat] = useState(1);
const [messageText, setMessageText] = useState("");
const [attachModal, setAttachModal] = useState({
  open:false,
  title:"",
  files:[]
});


const [chatList, setChatList] = useState([
  { id: 1, name: "Sarah Smith", role: "Parent (Alice Freeman)", type: "Parents", time: "10:42 AM", unread: 0, online: true, avatar: img(35) },
  { id: 2, name: "Michael Johnson", role: "Parent", type: "Parents", time: "09:15 AM", unread: 2, online: false, avatar: img(14) },
  { id: 3, name: "David Martinez", role: "Student", type: "Students", time: "Yesterday", unread: 0, online: true, avatar: img(11) },
  { id: 4, name: "Emma Chen", role: "Student", type: "Students", time: "Yesterday", unread: 0, online: false, avatar: img(32) },
  { id: 5, name: "Priya Patel", role: "Student", type: "Students", time: "Mon", unread: 1, online: true, avatar: img(25) },
]);

const [chatMessages, setChatMessages] = useState({
  1: [
    { from: "me", text: "Good morning Mrs. Smith! I wanted to give you a quick update on Alice's performance in class lately.", time: "09:35 AM" },
    { from: "them", text: "Good morning Mr. Fox! Oh, I'd love to hear about it. How is she doing?", time: "09:40 AM" },
    { from: "me", text: "She is doing fantastically. She just scored a 92% on her mid-term physics exam!", time: "09:41 AM" },
    { from: "them", text: "That's wonderful news! Thank you for the update and your continued support.", time: "10:42 AM" },
  ],
});
const [actionModal, setActionModal] = useState({
  open:false,
  type:"",
  title:""
});
  const [students]=useState(seedStudents);
  const [attendance,setAttendance]=useState(seedStudents.slice(0,6).map((s,i)=>({...s,roll:`0${i+1}`,att:i===1||i===4?"Absent":i===3?"Late":"Present"})));
  const [assignments, setAssignments] = useState([
  {
    id: 1,
    title: "Quadratic Equations Practice set",
    cls: "10-A",
    due: "Apr 15 2026",
    sub: "28 / 30 Submitted",
    pct: 93,
    status: "Active",
    files: [
      { name: "Quadratic_Worksheet.pdf", url: "/files/Quadratic_Worksheet.pdf" },
      { name: "Answer_Key.pdf", url: "/files/Answer_Key.pdf" }
    ]
  },
  {
    id: 2,
    title: "Algebraic Expressions",
    cls: "10-C",
    due: "Apr 13 2026",
    sub: "30 / 30 Submitted",
    pct: 100,
    status: "Needs Grading",
    files: [
      { name: "Algebra_Notes.pdf", url: "/files/Algebra_Notes.pdf" }
    ]
  },
  {
    id: 3,
    title: "Statistics chapter 4 problems",
    cls: "10-D",
    due: "Apr 18 2026",
    sub: "25 / 25 Submitted",
    pct: 100,
    status: "Completed",
    files: [
      { name: "Statistics_Worksheet.pdf", url: "/files/Statistics_Worksheet.pdf" },
      { name: "Formula_Sheet.pdf", url: "/files/Formula_Sheet.pdf" },
      { name: "Answer_Key.pdf", url: "/files/Answer_Key.pdf" }
    ]
  },
  {
    id: 4,
    title: "Trigonometry Introduction Quiz",
    cls: "10-B",
    due: "Apr 10 2026",
    sub: "12 / 24 Submitted",
    pct: 50,
    status: "Active",
    files: [
      { name: "Trigonometry_Quiz.pdf", url: "/files/Trigonometry_Quiz.pdf" }
    ]
  }
]);
  const [marks,setMarks]=useState(students.slice(0,5).map(s=>({id:s.id,name:s.name,sid:s.sid,avatar:s.avatar,math:92,alg:88,stat:95})));
  const menu=[["Dashboard","dashboard"],["My Classes","users"],["Students","users"],["Attendance","cal"],["Assignment","book"],["Exams & Marks","list"],["Messages","msg"]];
  const exportExcel=(data,name)=>{ const ws=XLSX.utils.json_to_sheet(data); const wb=XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb,ws,name); XLSX.writeFile(wb,`${name}.xlsx`); };
 const visibleStudents = students.filter((s) => {
  const search = studentSearch.toLowerCase();

  const matchSearch =
    s.name.toLowerCase().includes(search) ||
    s.sid.toLowerCase().includes(search) ||
    s.cls.toLowerCase().includes(search);

  const matchClass = cls === "All Classes" || s.cls === cls;

  return matchSearch && matchClass;
});
  const stats=useMemo(()=>({Present:attendance.filter(a=>a.att==="Present").length,Absent:attendance.filter(a=>a.att==="Absent").length,Late:attendance.filter(a=>a.att==="Late").length}),[attendance]);
  const perf=(m)=>m.math+m.alg+m.stat;
  function Header(){return <header className="tHeader"><button
        className="menuBtn"
        onClick={() => setShowSidebar(true)}
      >
        ☰
      </button>
<div className="tSearch"><Icon name="search"/><input
  value={headerSearch}
  onChange={(e) => setHeaderSearch(e.target.value)}
  placeholder="Search......./"
/></div><button
  className="bellBtn"
  onClick={() => {
    setPage("Dashboard");
    setTimeout(() => {
      document.getElementById("dashNotifications")?.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }, 100);
  }}
>
  <Icon name="bell" />
  {notifications.filter(n => !n.read).length > 0 && (
    <span className="notifyCount">
      {notifications.filter(n => !n.read).length}
    </span>
  )}
</button><div className="tUser"><img src={img(47)}/><div><b>Sarah Johnson</b><span>Teacher</span></div></div></header>}
  function Sidebar(){
  return (
    <>
      {showSidebar && (
        <div
          className="sidebarOverlay"
          onClick={() => setShowSidebar(false)}
        />
      )}

      <aside className={`tSidebar ${showSidebar ? "show" : ""}`}>
        <button
          type="button"
          className="closeSidebar"
          onClick={() => setShowSidebar(false)}
        >
          ✕
        </button>

        <div className="tLogo">
          <div className="logoCircle">
            <Icon name="logo" />
          </div>
          <h1>EduSmart</h1>
        </div>

        <nav>
          {menu.map((m) => (
            <button
              key={m[0]}
              className={page === m[0] ? "active" : ""}
              onClick={() => {
                setPage(m[0]);
                setShowSidebar(false);
              }}
            >
              <Icon name={m[1]} />
              <span>{m[0]}</span>
            </button>
          ))}
        </nav>

        <div className="sidebarGap"></div>

        <div className="sideBottom">
          <div className="tProfile">
            <img src={img(47)} alt="" />
            <div>
              <b>Sarah Johnson</b>
              <span>Teacher</span>
            </div>
          </div>

          <button onClick={onLogout}>
            <Icon name="out" />
            <span>Logout</span>
          </button>

          <button
            className={page === "Settings" ? "active" : ""}
            onClick={() => {
              setPage("Settings");
              setShowSidebar(false);
            }}
          >
            <Icon name="cog" />
            <span>Settings</span>
          </button>
        </div>
      </aside>
    </>
  );
}
  function Dashboard(){return <section className="tContent"><h2>Welcome Back, Sarah!</h2><p>Here’s what’s happening in your classes today - Saturday April 11</p><div className="tCards">
    {[["book",4,"Total Classes","This Semester","↗ 0%"],["users",15,"Total Students","vs last semester","↗ 5%"],["dashboard",86,"Avg Attendance","vs last month","↗ 3%"],["cal",3,"Pending Tasks","vs Yesterday","↘ 1%"]].map((x,i)=><div className="tCard" key={i}><Icon name={x[0]}/><h3>{x[1]}</h3><p>{x[2]}<br/>{x[3]}</p><span className={i===3?"red":""}>{x[4]}</span></div>)}</div>
    <div className="tGrid"><div className="panel"><h3>Attendance overview</h3><p>Monthly attendance rate %</p><div className="chart lineChart">
  <svg viewBox="0 0 560 320">
    <text x="20" y="48">100</text>
    <text x="28" y="98">80</text>
    <text x="28" y="148">60</text>
    <text x="28" y="198">40</text>
    <text x="28" y="248">20</text>
    <text x="36" y="292">0</text>

    <path className="grid" d="M70 45H535M70 95H535M70 145H535M70 195H535M70 245H535M70 290H535" />
    <path className="area" d="M100 75 L160 88 L220 62 L280 105 L340 82 L400 55 L460 86 L520 72 L520 290 L100 290Z" />
    <polyline className="line" points="100,75 160,88 220,62 280,105 340,82 400,55 460,86 520,72" />

    <text x="95" y="312">Jan</text>
    <text x="155" y="312">Feb</text>
    <text x="215" y="312">Mar</text>
    <text x="275" y="312">Apr</text>
    <text x="335" y="312">May</text>
    <text x="395" y="312">Jun</text>
    <text x="455" y="312">July</text>
    <text x="515" y="312">Aug</text>
  </svg>

  <b className="legend">• rate</b>
</div>
</div>
    <div className="panel">
  <h3>Student Performance</h3>
  <p>Avg vs Top Performers</p>

  <div className="performanceChart">

    <div className="yAxis">
      <span>100</span>
      <span>80</span>
      <span>60</span>
      <span>40</span>
      <span>20</span>
      <span>0</span>
    </div>

    <div className="barChart">
      {[72,75,68,78,80,82,77,84].map((v,i)=>(
        <div className="barPair" key={i}>
          <span style={{height:`${v * 1.9}px`}}></span>
          <b style={{height:`${(v + 14) * 1.9}px`}}></b>

          <small>
            {["Jan","Feb","Mar","Apr","May","Jun","July","Aug"][i]}
          </small>
        </div>
      ))}
    </div>

  </div>

  <div className="legend2">
    <i></i> Avg
    <em></em> Top
  </div>
</div>
    <div className="panel"><h3>Today’s Timetable</h3>{[["8.00AM","Mathematics","Class 10-A Room 201","Lecture"],["10.00AM","Advanced Algebra","Class 10-C Room 105","Lab"],["12.00PM","Lunch Break","",""],["1.00PM","Mathematics","Class 10-B Room 202","Lecture"],["3.00PM","Statistics","Class 10-D Room 106","Lecture"]].map(t=><div className="timeRow" key={t[0]}><div><b>{t[0]}</b><small>{t[2]?"1h":"30m"}</small></div><section><h4>{t[1]}</h4><p>{t[2]}</p></section>{t[3]&&<span>{t[3]}</span>}</div>)}</div>
    <div className="panel"><h3>Recent Activity</h3><div className="activityList"><p>📌 Emma Rodriguez submitted Assignment #5 <small>10 minutes ago</small></p><p>📌 Attendance marked for class 10-A <small>1 hour ago</small></p><p>📌 Marks published for unit 3 exam 10-B <small>2 hour ago</small></p><p>💬 New message from david johnson <small>3 hour ago</small></p></div><h3 id="dashNotifications">Notifications</h3>

{notifications.map((n,i)=>(
  <div
    className={"notify n"+i}
    key={n.id}
    onClick={()=>
      setNotifications(prev =>
        prev.map(x =>
          x.id === n.id
            ? { ...x, read:true }
            : x
        )
      )
    }
  >
    <span></span>
    {n.text}
  </div>
))}</div></div></section>}
  function MyClasses(){return <section className="tContent"><div className="pageTop"><div><h2>My Classes</h2><p>Manage at your assigned classes and subjects</p></div><button className="mainBtn" onClick={()=>{setEdit(null);setModal("class")}}><Icon name="book"/>New Class</button></div><div className="classGrid">{classes.map(c=><div className="classCard" key={c.id}><div className="bookBox"><Icon name="book"/></div><h3>{c.grade}</h3><p>{c.subject}</p><div className="classInfo"><span><Icon name="users"/>Students</span><b>{c.students}</b></div><div className="classInfo"><span>Room</span><b>{c.room}</b></div><small>{c.time}</small><div className="classActions"><button onClick={()=>setPage("Students")}><Icon name="eye"/>View Students</button><button onClick={()=>setPage("Attendance")}><Icon name="cal"/>Attendance</button><button onClick={()=>{setEdit(c);setModal("class")}}><Icon name="edit"/></button><button onClick={()=>setClasses(classes.filter(x=>x.id!==c.id))}><Icon name="del"/></button></div></div>)}</div></section>}
  function Students(){return <section className="tContent"><h2>Students</h2><div className="filterBar">
  <div className="miniSearch">
    <Icon name="search" />
    <input
      value={studentSearch}
      onChange={(e) => setStudentSearch(e.target.value)}
      placeholder="Search by name or ID..."
    />
  </div>

  <select value={cls} onChange={(e) => setCls(e.target.value)}>
    <option>All Classes</option>

    {classes.map((c) => (
      <option
        key={c.id}
        value={c.grade.replace("Class ", "")}
      >
        {c.grade}
      </option>
    ))}
  </select>

  <button
    className="mainBtn small"
    onClick={() => exportExcel(visibleStudents, "Students")}
  >
    Export Excel
  </button>
</div>
<div className="tableBox"><table><thead><tr><th>Student</th><th>Class</th><th>Attendance %</th><th>Performance</th></tr></thead><tbody>{visibleStudents.map(s=><tr key={s.id}><td><div className="person"><img src={s.avatar}/><div><b>{s.name}</b><small>{s.sid}</small></div></div></td><td><span className="pill">{s.cls}</span></td><td><b className={s.attendance<75?"bad":s.attendance<90?"warn":"good"}>{s.attendance}%</b> <span className={s.attendance<75?"bad":s.attendance<90?"warn":"good"}>{s.status}</span></td><td><b>{s.grade}</b> <span>{s.score}/100</span><div className="progress"><i style={{width:`${s.score}%`}}></i></div></td></tr>)}</tbody></table></div></section>}
 
  function Attendance(){const classAttendance = students
  .filter((s) => s.cls === currentClass?.grade.replace("Class ", ""))
  .map((s) => ({
    ...s,
    roll: s.sid,
    att: attendance.find((a) => a.id === s.id)?.att || "Present",
  }));
return <section className="tContent"><div className="pageTop"><h2>Attendance Marking</h2><button
  className="mainBtn"
  onClick={() => {
    exportExcel(attendance,"Attendance");
    addNotification("Attendance saved successfully");
  }}
>
  <Icon name="save"/>Save Attendance
</button></div><div className="attendanceStats"><div><b>{stats.Present}</b><span>Present</span></div><div><b>{stats.Absent}</b><span>Absent</span></div><div><b>{stats.Late}</b><span>Late</span></div></div><div className="twoCol"><div className="attBox" key={selectedClass}><div className="attTop"><select
  value={selectedClass}
    onChange={(e) => setSelectedClass(Number(e.target.value))}
  >
    {classes.map((c) => (
      <option key={c.id} value={c.id}>
        {c.grade} - {c.subject}
      </option>
    ))}

</select><span className="weekBadge">This Week</span><b>{classAttendance.length} Students</b></div>{classAttendance.map(a =><div className="attRow" key={a.id}><div className="person"><img src={a.avatar}/><div><b>{a.name}</b><small>Roll No: {a.roll}</small></div></div><div className="seg">{["Present","Absent","Late"].map(x=><button key={x} className={a.att===x?x.toLowerCase():""} onClick={()=>setAttendance(attendance.map(r=>r.id===a.id?{...r,att:x}:r))}>{x==="Present"?"✓":x==="Absent"?"×":"◷"} {x}</button>)}</div></div>)}</div><Analytics/></div></section>}
  function Analytics(){return <div className="analytics"><h3>Monthly Analytics</h3><div className="miniBars">{[92,88,94,91].map((v,i)=><div key={i}><span style={{height:v*2}}></span><b style={{height:(100-v)*1.5}}></b><small>{["Jan","Feb","Mar","Apr"][i]}</small></div>)}</div><div className="legend2"><i></i> Present <em></em> Absent</div>{[["Class 10-A",92],["Class 10-B",96],["Class 10-C",85],["Class 10-D",96]].map(x=><p className="lineProg" key={x[0]}><b>{x[0]}</b><span><i style={{width:`${x[1]}%`}}></i></span><strong>{x[1]}%</strong></p>)}</div>}
  function Assignment(){const filtered = assignments.filter(
  a =>
    (cls === "All Classes" || a.cls === cls) &&
    (statusFilter === "All Status" || a.status === statusFilter) &&
    a.title.toLowerCase().includes(q.toLowerCase())
);return <section className="tContent"><div className="pageTop"><h2>Assignments</h2><button className="mainBtn" onClick={()=>{setEdit(null);setModal("assign")}}><Icon name="plus"/>Create Assignment</button></div><div className="miniCards"><div><Icon name="book"/><b>12</b><span>Active Assignments</span></div><div><Icon name="cal"/><b>8</b><span>Needs Grading</span></div><div><Icon name="save"/><b>45</b><span>Completed</span></div></div><div className="filterBar">
  <div className="miniSearch">
    <Icon name="search" />
    <input
      value={q}
      onChange={(e) => setQ(e.target.value)}
      placeholder="Search assignments..."
    />
  </div>

  <select
    value={cls}
    onChange={(e) => setCls(e.target.value)}
  >
    <option value="All Classes">All Classes</option>

    {[...new Set(assignments.map(a => a.cls))].map(c => (
      <option key={c} value={c}>
        {c}
      </option>
    ))}
  </select>

  <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
  >
    <option value="All Status">All Status</option>
    <option value="Active">Active</option>
    <option value="Needs Grading">Needs Grading</option>
    <option value="Completed">Completed</option>
  </select>
</div><div className="tableBox"><table><thead><tr><th>Assignment Title</th><th>Class</th><th>Due Date</th><th>Submissions</th><th>Status</th><th>Actions</th></tr></thead><tbody>{filtered.map(a=><tr key={a.id}><td><b>{a.title}</b>
{gradeData[a.title] && (
  <div className="gradeInfo">
    <b>Marks:</b> {gradeData[a.title].marks}
    <br />
    <small>{gradeData[a.title].remarks}</small>

  </div>
)}
  <button
  className="attachInfo"
  onClick={() =>
  setAttachModal({
  open: true,
  title: a.title,
  files: Array.isArray(a.files) ? a.files : [],
})
}
  
>
  <svg viewBox="0 0 24 24">
    <path d="M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L11 4.93"/>
    <path d="M14 11a5 5 0 0 0-7.07 0L4.81 13.12a5 5 0 0 0 7.07 7.07L13 19.07"/>
  </svg>
  {Array.isArray(a.files) ? a.files.length : 0} Files attached
</button></td><td><span className="pill">{a.cls}</span></td><td>{a.due}</td><td><b>{a.sub}</b><span>{a.pct}%</span><div className="progress greenLine"><i style={{width:`${a.pct}%`}}></i></div></td><td><span className={"status "+a.status.replaceAll(" ","").toLowerCase()}>{a.status}</span></td>
 <td className="actionBtns">
  <button
  className="gradeBtn"
  onClick={() =>
    setActionModal({
      open:true,
      type:"grade",
      title:a.title
    })
  }
>
  Grade
</button>

  <button
  className="uploadBtn"
  onClick={() =>
    setActionModal({
      open:true,
      type:"upload",
      title:a.title
    })
  }
>
  <svg viewBox="0 0 24 24">
    <path d="M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L11 4.93"/>
    <path d="M14 11a5 5 0 0 0-7.07 0L4.81 13.12a5 5 0 0 0 7.07 7.07L13 19.07"/>
  </svg>
</button>
</td></tr>)}</tbody></table></div></section>}
 function Exams() {

  const units = [
    "Unit 1 - Algebra basics Feb 2026",
    "Unit 2 - Linear Equations Mar 2026",
    "Unit 3 - Quadratic Equations Apr 2026",
  ];

  const unitMarks = {
    "Unit 1": { math: 72, alg: 68, stat: 75 },
    "Unit 2": { math: 84, alg: 79, stat: 82 },
    "Unit 3": { math: 92, alg: 88, stat: 95 },
  };

  const currentMarks =
    unitMarks[examUnit] || unitMarks["Unit 3"];

  const examStudents =
    students.filter((s) => s.cls === examClass);


  return (
    <section className="tContent">
      <div className="pageTop">
        <div>
          <h2>Exam Marks</h2>
          <p>Enter marks and track student performance</p>
        </div>

        <button className="mainBtn" onClick={() => setPublishModal(true)}>
          <Icon name="book" /> Publish Marks
        </button>
      </div>

      <div className="miniCards examCards">
        <div><Icon name="book" /><b>238/300</b><span>Average score<br />Across all subjects</span></div>
        <div><Icon name="book" /><b>285/300</b><span>Highest score<br />Top performer</span></div>
        <div><Icon name="book" /><b>88%</b><span>Pass Rate<br />260% threshold</span></div>
      </div>

      <div className="tabs">
        {units.map((u, i) => (
          <button
            key={u}
            className={examUnit === `Unit ${i + 1}` ? "active" : ""}
            onClick={() => setExamUnit(`Unit ${i + 1}`)}
          >
            {u}
          </button>
        ))}
      </div>

      <div className="pageTop">
        <div>
          <h2>Marks Entry class {examClass}</h2>
          <p>Enter Score for Each subject out of 100</p>
        </div>

        <select
          className="classSelect"
          value={examClass}
          onChange={(e) => setExamClass(e.target.value)}
        >
          {classes.map((c) => (
            <option key={c.id} value={c.grade.replace("Class ", "")}>
              {c.grade}
            </option>
          ))}
        </select>
      </div>

      <div className="tableBox">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Mathematics</th>
              <th>Adv Algebra</th>
              <th>Statistics</th>
              <th>Performance</th>
            </tr>
          </thead>

          <tbody>
            {examStudents.map((s) => {
            const m = {
  id: s.id,
  name: s.name,
  sid: s.sid,
  avatar: s.avatar,
  math: currentMarks.math,
  alg: currentMarks.alg,
  stat: currentMarks.stat,
};

              const total = m.math + m.alg + m.stat;

              return (
                <tr key={s.id}>
                  <td>
                    <div className="person">
                      <img src={s.avatar} />
                      <div>
                        <b>{s.name}</b>
                        <small>{s.sid}</small>
                      </div>
                    </div>
                  </td>

                  {["math", "alg", "stat"].map((k) => (
                    <td key={k}>
                      <input
                        className="markInput"
                        type="number"
                        value={m[k]}
                        onChange={(e) => {
                          const value = Number(e.target.value);
                          const exists = marks.some((x) => x.id === s.id);

                          if (exists) {
                            setMarks(
                              marks.map((x) =>
                                x.id === s.id ? { ...x, [k]: value } : x
                              )
                            );
                          } else {
                            setMarks([...marks, { ...m, [k]: value }]);
                          }
                        }}
                      />
                    </td>
                  ))}

                  <td>
                    <b>{total > 260 ? "Grade A+" : total > 230 ? "Grade B" : "Grade C"}</b>
                    <span>{total}/300</span>
                    <div className="progress">
                      <i style={{ width: `${total / 3}%` }}></i>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
  function Messages() {
  const activeChat = chatList.find((c) => c.id === selectedChat) || chatList[0];

  const filteredChats = chatList.filter((c) => {
    const matchTab = chatTab === "All" || c.type === chatTab;
    const matchSearch = c.name.toLowerCase().includes(chatSearch.toLowerCase());
    return matchTab && matchSearch;
  });

  const sendMessage = () => {
    if (!messageText.trim()) return;

    setChatMessages({
      ...chatMessages,
      [selectedChat]: [
        ...(chatMessages[selectedChat] || []),
        { from: "me", text: messageText, time: "Now" },
      ],
    });
    addNotification("New message sent successfully");
    setMessageText("");
  };

  return (
    <section className="tContent">
      <div className="pageTop">
        <h2>Messages</h2>

        <div className="msgTopBtns">
          <button
            onClick={() =>
              setChatList(chatList.map((c) => ({ ...c, unread: 0 })))
            }
          >
            ⋮ Mark all as read
          </button>

          <button
            className="mainBtn"
            onClick={() => {
              const name = prompt("Enter new contact name");
              if (!name) return;

              const newChat = {
                id: Date.now(),
                name,
                role: "New Contact",
                type: "Parents",
                time: "Now",
                unread: 0,
                online: true,
                avatar: img(40),
              };

              setChatList([newChat, ...chatList]);
              setSelectedChat(newChat.id);
              setChatMessages({ ...chatMessages, [newChat.id]: [] });
            }}
          >
            ✎ New Message
          </button>
        </div>
      </div>

      <div className="chatBox">
        <aside className="chatLeft">
          <div className="chatSearch">
            <Icon name="search" />
            <input
              value={chatSearch}
              onChange={(e) => setChatSearch(e.target.value)}
              placeholder="Search messages..."
            />
          </div>

          <div className="chatTabs">
            {["All", "Students", "Parents"].map((t) => (
              <button
                key={t}
                className={chatTab === t ? "active" : ""}
                onClick={() => setChatTab(t)}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="chatUsers">
            {filteredChats.map((c) => (
              <button
                key={c.id}
                className={selectedChat === c.id ? "active" : ""}
                onClick={() => {
                  setSelectedChat(c.id);
                  setChatList(
                    chatList.map((x) =>
                      x.id === c.id ? { ...x, unread: 0 } : x
                    )
                  );
                }}
              >
                <div className="avatarWrap">
                  <img src={c.avatar} />
                  <span className={c.online ? "online" : ""}></span>
                </div>

                <div>
                  <b>{c.name}</b>
                  <p>{(chatMessages[c.id]?.at(-1)?.text || "No messages yet").slice(0, 32)}...</p>
                </div>

                <small>{c.time}</small>

                {c.unread > 0 && <em>{c.unread}</em>}
              </button>
            ))}
          </div>
        </aside>

        <main className="chatMain">
          <div className="chatHead">
            <div className="person">
              <img src={activeChat.avatar} />
              <div>
                <b>{activeChat.name}</b>
                <small>{activeChat.role}</small>
              </div>
            </div>

            <div className="chatActions">
              <button onClick={() => alert("Calling " + activeChat.name)}>☎</button>
              <button onClick={() => alert("Video call started")}>▣</button>
              <button onClick={() => alert(activeChat.role)}>ⓘ</button>
            </div>
          </div>

          <div className="chatMessagesArea">
            <p className="chatDate">Today, 09:30 AM</p>

            {(chatMessages[selectedChat] || []).map((m, i) => (
              <div key={i} className={m.from === "me" ? "bubble me" : "bubble them"}>
                <span>{m.text}</span>
                <small>{m.time}</small>
              </div>
            ))}
          </div>
<div className="chatInput">

  <button className="chatIconBtn" onClick={() => alert("Attach file")}>
    <svg viewBox="0 0 24 24"><path d="M21 10.5 12 19.5a6 6 0 0 1-8.5-8.5l9.5-9.5a4 4 0 0 1 5.7 5.7L9.5 16.4a2 2 0 0 1-2.8-2.8L15 5.3"/></svg>
  </button>

  <button className="chatIconBtn" onClick={() => alert("Image upload")}>
    <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
  </button>

  <input
    value={messageText}
    onChange={(e) => setMessageText(e.target.value)}
    onKeyDown={(e) => {
      if (e.key === "Enter") sendMessage();
    }}
    placeholder="Type your message here..."
  />

  <div className="emojiWrap">
    <button className="chatIconBtn" onClick={() => setShowEmoji(!showEmoji)}>
      <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/></svg>
    </button>

    {showEmoji && (
      <div className="emojiList">
        {["😊","😂","😍","👍","🙏","🎉","❤️","😎","😢","👏"].map((e) => (
          <button
            key={e}
            onClick={() => {
              setMessageText(messageText + e);
              setShowEmoji(false);
            }}
          >
            {e}
          </button>
        ))}
      </div>
    )}
  </div>

  <button className="sendBtn" onClick={sendMessage}>
    <svg viewBox="0 0 24 24"><path d="M22 2 11 13"/><path d="M22 2 15 22 11 13 2 9 22 2Z"/></svg>
  </button>
</div>
     
        </main>
      </div>
    </section>
  );
}
  function Settings(){
  
  const updateForm = (key, value) => {
    setSettingsForm({ ...settingsForm, [key]: value });
  };

  const toggleNotify = (key) => {
    setNotifySettings({ ...notifySettings, [key]: !notifySettings[key] });
  };

  return (
    <section className="tContent">
      <div className="pageTop">
        <div>
          <h2>Settings</h2>
          <p>Manage your account preferences and profile</p>
        </div>

        <button className="mainBtn" onClick={onLogout}>
          <Icon name="out" /> Log Out
        </button>
      </div>

      <div className="settingsCard">
        <h3 className="suggestTitle">☻ Suggestions</h3>

        <div className="profileHead">
          <div className="profileInitial">SJ</div>
          <div>
            <h2>{settingsForm.name}</h2>
            <p>{settingsForm.subject}. {settingsForm.department}</p>
            <p>Joined August 2019</p>
          </div>
        </div>

        <div className="settingsGrid">
          <label>
            Full Name
            <input value={settingsForm.name} onChange={(e)=>updateForm("name", e.target.value)} />
          </label>

          <label>
            Email Address
            <input value={settingsForm.email} onChange={(e)=>updateForm("email", e.target.value)} />
          </label>

          <label>
            Phone number
            <input value={settingsForm.phone} onChange={(e)=>updateForm("phone", e.target.value)} />
          </label>

          <label>
            Subject
            <input value={settingsForm.subject} onChange={(e)=>updateForm("subject", e.target.value)} />
          </label>
        </div>

        <label className="fullLabel">
          Department
          <input value={settingsForm.department} onChange={(e)=>updateForm("department", e.target.value)} />
        </label>

        <label className="fullLabel">
          Bio
          <textarea value={settingsForm.bio} onChange={(e)=>updateForm("bio", e.target.value)} />
        </label>

        <button className="mainBtn saveRight" onClick={()=>alert("Settings saved successfully")}>
          <Icon name="save" /> Save Changes
        </button>
      </div>

      <div className="notificationCard">
        <h2><Icon name="bell" /> Notification</h2>

        {[
          ["assignment", "Assignment Submissions", "Get notified when students submit assignments"],
          ["attendance", "Attendance Alerts", "Low attendance threshold warnings"],
          ["messages", "New Messages", "Messages from students and parents"],
          ["grades", "Grade Approvals", "When admin approves published grades"],
        ].map(([key, title, desc]) => (
          <div className="notifySettingRow" key={key}>
            <div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>

            <button
              className={notifySettings[key] ? "switchBtn on" : "switchBtn"}
              onClick={() => toggleNotify(key)}
            >
              <span></span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
  function Modal() {
  if (!modal) return null;

  const isClass = modal === "class";

  const save = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);

    if (isClass) {
      const grade = f.get("grade")?.trim();
      const subject = f.get("subject")?.trim();
      const studentsCount = f.get("students");
      const room = f.get("room")?.trim();
      const time = f.get("time")?.trim();

      if (!grade) return alert("Class Name is required");
      if (!subject) return alert("Subject is required");
      if (!studentsCount || Number(studentsCount) <= 0)
        return alert("Students count is required");
      if (!room) return alert("Room is required");
      if (!time) return alert("Schedule is required");

      const obj = {
        id: edit?.id || Date.now(),
        grade,
        subject,
        students: Number(studentsCount),
        room,
        time,
      };

      setClasses(edit ? classes.map((x) => x.id === edit.id ? obj : x) : [...classes, obj]);
    } else {
      const title = f.get("title")?.trim();
      const maxScore = f.get("maxScore");
      const clsValue = f.get("cls")?.trim();
      const due = f.get("due");
      const fileInput = f.get("file");
      const today = new Date().toISOString().slice(0, 10);

      if (!title) return alert("Assignment title is required");
      if (!maxScore || Number(maxScore) <= 0)
        return alert("Max Score is required");
      if (!clsValue) return alert("Class is required");
      if (!due) return alert("Date is required");
      if (due > today) return alert("Future date is not allowed");

      const files =
        fileInput && fileInput.name
          ? [{ name: fileInput.name, url: URL.createObjectURL(fileInput) }]
          : [];

      const obj = {
        id: edit?.id || Date.now(),
        title,
        cls: clsValue,
        due,
        maxScore: Number(maxScore),
        sub: "0 / 30 Submitted",
        pct: 0,
        status: "Active",
        files,
      };

      setAssignments(edit ? assignments.map((x) => x.id === edit.id ? obj : x) : [...assignments, obj]);
      addNotification(edit ? "Assignment updated successfully" : "New assignment created successfully");
    }

    setModal(null);
    setEdit(null);
  };

  return (
    <div className="modalOverlay">
      <form className="classModal" onSubmit={save}>
        <h2>{edit ? "Edit" : "Create New"} {isClass ? "Class" : "Assignment"}</h2>

        {isClass ? (
          <>
            <div className="formRow">
              <label>Class Name
                <input name="grade" defaultValue={edit?.grade || ""} placeholder="Class 10-A" />
              </label>

              <label>Subject
                <input name="subject" defaultValue={edit?.subject || ""} placeholder="Mathematics" />
              </label>
            </div>

            <label>Students
              <input name="students" type="number" min="1" defaultValue={edit?.students || ""} />
            </label>

            <label>Room
              <input name="room" defaultValue={edit?.room || ""} />
            </label>

            <label>Schedule
              <input name="time" defaultValue={edit?.time || ""} />
            </label>
          </>
        ) : (
          <>
            <label>Assignment title
              <input name="title" defaultValue={edit?.title || ""} placeholder="eg midterm maths" />
            </label>

            <div className="formRow">
              <label>Max Score
                <input name="maxScore" type="number" min="1" placeholder="100" />
              </label>

              <label>Class
                <input name="cls" defaultValue={edit?.cls || ""} placeholder="eg 10-A" />
              </label>
            </div>

            <label>Date
              <input
                name="due"
                type="date"
                max={new Date().toISOString().slice(0, 10)}
                defaultValue={edit?.due || ""}
              />
            </label>

            <label>Attach File Optional
              <input name="file" type="file" />
            </label>
          </>
        )}

        <div className="modalBtns">
          <button type="button" onClick={() => setModal(null)}>Cancel</button>
          <button className="createBtn">
            {isClass ? "Create Class" : "Create Assignment"}
          </button>
        </div>
      </form>
    </div>
  );
}
  const renderPage = () => {
  switch (page) {
    case "Dashboard":
      return Dashboard();

    case "My Classes":
      return MyClasses();

    case "Students":
      return Students();

    case "Attendance":
      return Attendance();

    case "Assignment":
      return Assignment();

    case "Exams & Marks":
      return Exams();

    case "Messages":
      return Messages();

    case "Settings":
      return Settings();

    default:
      return Dashboard();
  }
};
  return <div className="teacherApp"><Sidebar/><main className="tMain"><Header/>{renderPage()}<button className="aiFloating" onClick={()=>setShowAI(true)}>☆ AI Assistant</button>{showAI&&<div className="aiPopup"><div className="aiBox"><div className="aiTop"><div><h3>AI Teaching Assistant</h3><p>Powered by classroom analytics</p></div><button onClick={()=>setShowAI(false)}>×</button></div><div className="aiTabs">{["insights","suggestions","alerts"].map(t=><button className={aiTab===t?"active":""} onClick={()=>setAiTab(t)} key={t}>{t}</button>)}</div>{aiTab==="insights"&&<><div className="aiCard good">Class 10-A shows 12% improvement in algebra scores this month compared to last month.</div><div className="aiCard warn">3 Students in class 10 C are scoring below 60%. Early intervention recommended</div><div className="aiCard good">Assignment Submission rate increased to 94% across all classes.</div></>}{aiTab==="suggestions"&&<><div className="aiCard good">Consider peer tutoring sessions for class 10c high performance can mentor struggling students,</div><div className="aiCard good">Introduce visual aids for statistics lessons. Data shows 15% better comprehension with graph based teaching.</div><div className="aiCard good">Weekly quick quizzes 5-10min could improve retention by reinforcing key concepts.</div></>}{aiTab==="alerts"&&<><div className="aiCard danger">HIGH Isabella Davis attendance at 68% below required 75% threshold. Parental contact advised.</div><div className="aiCard warn">MEDIUM Assignment #5 has 8 pending submissions due tomorrow. Send reminder.</div><div className="aiCard blue">Low 3 students in 10-D haven”t logged in this week. Check engagement.</div></>}</div></div>}{actionModal.open && (
  <div className="modalOverlay">
    <div className="actionModal">
      <h2>
        {actionModal.type === "grade"
          ? "Grade Assignment"
          : "Upload File"}
      </h2>

      <p>{actionModal.title}</p>

      {actionModal.type === "grade" ? (
  <>
    <textarea
      className="gradeRemarksInput"
      placeholder="Enter remarks..."
      rows="4"
    />

    <input
      className="gradeMarksInput"
      type="number"
      min="0"
      max="100"
      placeholder="Enter Marks"
    />
  </>
) : (
        <>
         <input
  type="file"
  onChange={(e) => setUploadFile(e.target.files[0])}
/>
        </>
      )}

      <div className="modalBtns">
        <button
          onClick={() =>
            setActionModal({
              open:false,
              type:"",
              title:""
            })
          }
        >
          Cancel
        </button>

        <button
          className="createBtn"
          onClick={() => {
  if (actionModal.type === "upload") {
    if (!uploadFile) return alert("Please choose a file");

    setAssignments(prev =>
      prev.map(a =>
        a.title === actionModal.title
          ? {
              ...a,
              files: [
                ...(Array.isArray(a.files) ? a.files : []),
                {
                  name: uploadFile.name,
                  url: URL.createObjectURL(uploadFile),
                },
              ],
            }
          : a
      )
    );

    setUploadFile(null);
    addNotification("File uploaded successfully");
  } else {
    const marksInput = document.querySelector(".gradeMarksInput")?.value;
    const remarksInput = document.querySelector(".gradeRemarksInput")?.value;

    if (!marksInput) return alert("Please enter marks");

    setGradeData({
      ...gradeData,
      [actionModal.title]: {
        marks: marksInput,
        remarks: remarksInput,
      },
    });

    addNotification("Assignment graded successfully");
  }

  setActionModal({ open:false, type:"", title:"" });
}}
        >
          Save
        </button>
      </div>
    </div>
  </div>
)}{attachModal.open && (
  <div className="modalOverlay">
    <div className="actionModal">
      <h2>Attached Files</h2>
      <p>{attachModal.title}</p>

      <div className="fileList">
        {attachModal.files.map((file,i)=>(
  <div className="fileItem" key={i}>

    <div className="fileInfo">
      <b>{file.name}</b>
      <small>PDF Document</small>
    </div>

    <div className="fileActions">

      <a
        href={file.url}
        target="_blank"
        rel="noreferrer"
        className="viewBtn"
      >
        View
      </a>

      <a
  href="https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
  download
  className="downloadBtn"
>
  Download
</a>

    </div>

  </div>
))}
      </div>

      <div className="modalBtns">
        <button onClick={() => setAttachModal({open:false,title:"",files:[]})}>
          Close
        </button>
        <button className="createBtn">
          Download All
        </button>
      </div>
    </div>
  </div>
)}</main><Modal/>{publishModal && (
  <div className="modalOverlay">
    <div className="classModal publishBox">
      <h2>Publish Marks</h2>
      <p>Are you sure you want to publish {examUnit} marks for Class {examClass}?</p>

      <div className="modalBtns">
        <button type="button" onClick={() => setPublishModal(false)}>
          Cancel
        </button>

        <button
          className="createBtn"
         onClick={() => {
  setPublishModal(false);
  addNotification(`${examUnit} marks published for Class ${examClass}`);
  alert("Marks Published Successfully");
}}
        >
          Publish
        </button>
      </div>
    </div>
  </div>
)}</div>
}
