import { useMemo, useState } from "react";
import { useSchool } from "../context/SchoolContext.jsx";

const initialClasses = [
  { id: 1, title: "Grade 5 - Section A", room: "Room 101", students: 32, grade: "Grade 5", teacher: "Sarah Connor", schedule: "Mon - Fri 8:00-15:00" },
  { id: 2, title: "Grade 6 - Section B", room: "Room 205", students: 28, grade: "Grade 6", teacher: "Robert Chen", schedule: "Mon - Fri 8:00-15:30" },
  { id: 3, title: "Grade 4 - Section A", room: "Room 103", students: 30, grade: "Grade 4", teacher: "Maria Santos", schedule: "Mon - Fri 8:00-14:30" },
  { id: 4, title: "Grade 7 - Section C", room: "Room 101", students: 32, grade: "Grade 7", teacher: "James Porter", schedule: "Mon - Fri 8:00-15:00" },
  { id: 5, title: "Grade 5 - Section B", room: "Room 205", students: 28, grade: "Grade 5", teacher: "Lisa Park", schedule: "Mon - Fri 8:00-15:30" },
  { id: 6, title: "Grade 8 - Section A", room: "Room 103", students: 30, grade: "Grade 8", teacher: "Alice Johnson", schedule: "Mon - Fri 8:00-14:30" },
  { id: 7, title: "Grade 3 - Section A", room: "Room 101", students: 32, grade: "Grade 3", teacher: "David Kim", schedule: "Mon - Fri 8:00-15:00" },
];

const initialSubjects = [
  { id: 1, name: "Mathematics", code: "MATH101", teacher: "Sarah Connor", hrs: "5h", grade: "Grade 5" },
  { id: 2, name: "Science", code: "SCI101", teacher: "Robert Chen", hrs: "5h", grade: "Grade 3" },
  { id: 3, name: "English", code: "ENG101", teacher: "Maria Santos", hrs: "5h", grade: "Grade 7" },
  { id: 4, name: "History", code: "HIS101", teacher: "James Porter", hrs: "5h", grade: "Grade 4" },
  { id: 5, name: "Arts", code: "ART101", teacher: "Lisa Park", hrs: "5h", grade: "Grade 8" },
  { id: 6, name: "Physical Education", code: "PE101", teacher: "David Kim", hrs: "5h", grade: "Grade 6" },
];

const examResults = [
  ["Olivia Williams", 42, "B", "Fail"],
  ["Ethan Jones", 48, "B", "Fail"],
  ["Ava Davis", 54, "B", "Pass"],
  ["Masson Garcia", 60, "A", "Pass"],
  ["Sophia Martinez", 66, "A", "Pass"],
  ["James Hernandez", 72, "A", "Pass"],
];

const initialExams = [
  {
    id: 1,
    title: "English Writing Assessment",
    status: "Completed",
    date: "April 16 2026",
    grade: "Grade 6",
    subject: "English",
    passed: "4/6 Passed",
    open: true,
    results: examResults,
  },
  {
    id: 2,
    title: "Unit Test Mathematics",
    status: "Completed",
    date: "April 18 2026",
    grade: "Grade 5",
    subject: "Mathematics",
    passed: "4/6 Passed",
    open: true,
    results: examResults,
  },
  {
    id: 3,
    title: "Mid Term Examination",
    status: "Scheduled",
    date: "April 20-25 2026",
    grade: "Grade 5-8",
    subject: "All Subjects",
    passed: "4/6 Passed",
    open: true,
    results: examResults,
  },
  {
    id: 4,
    title: "Final Exam Term 1",
    status: "Planning",
    date: "May 5-15 2026",
    grade: "Grade 3-8",
    subject: "All Subjects",
    passed: "4/6 Passed",
    open: true,
    results: examResults,
  },
  {
    id: 5,
    title: "Science Lab Practical",
    status: "Upcoming",
    date: "Apr 22 2026",
    grade: "Grade 7-8",
    subject: "Science",
    passed: "4/6 Passed",
    open: true,
    results: examResults,
  },
];
const schedules = [
  "Mon - Fri 8:00-15:00",
  "Mon - Fri 8:00-15:30",
  "Mon - Fri 8:00-14:30",
  "Mon - Thu 9:00-15:00",
];


function TabIcon({ type }) {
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

  if (type === "class") {
    return (
      <svg {...common}>
        <path d="M4 8.5 12 4l8 4.5-8 4.5L4 8.5Z" />
        <path d="M6 11v4.5c0 1.4 2.7 3.5 6 3.5s6-2.1 6-3.5V11" />
      </svg>
    );
  }

  if (type === "subject") {
    return (
      <svg {...common}>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15Z" />
      </svg>
    );
  }

  if (type === "time") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function EditIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v6M14 11v6M9 6V4h6v2" />
    </svg>
  );
}

function ArrowIcon({ open }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      style={{
        transform: open ? "rotate(180deg)" : "rotate(0deg)",
        transition: "0.25s",
      }}
    >
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Academic() {
  const [tab, setTab] = useState("classes");
  const [grade, setGrade] = useState("All Grade");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const { academic, setAcademic } = useSchool();

  const [classes, setClasses] = useState(() => JSON.parse(localStorage.getItem("academicClasses")) || initialClasses);
  const [subjects, setSubjects] = useState(() => JSON.parse(localStorage.getItem("academicSubjects")) || initialSubjects);
  const [exams, setExams] = useState(() => JSON.parse(localStorage.getItem("academicExams")) || initialExams);

  const empty = {
    title: "",
    room: "",
    students: "",
    grade: "Grade 5",
    teacher: "",
    schedule: schedules[0],
    name: "",
    code: "",
    hrs: "5h",
    status: "Scheduled",
    date: "",
    subject: "",
    passed: "",
  };

  const [form, setForm] = useState(empty);

  const activeData = tab === "classes" ? classes : tab === "subjects" ? subjects : exams;

  const save = (data) => {
    if (tab === "classes") {
      setClasses(data);
      localStorage.setItem("academicClasses", JSON.stringify(data));
    }

    if (tab === "subjects") {
      setSubjects(data);
      localStorage.setItem("academicSubjects", JSON.stringify(data));
    }

    if (tab === "exams") {
      setExams(data);
      localStorage.setItem("academicExams", JSON.stringify(data));
    }
  };

  const filtered = useMemo(() => {
    return activeData.filter((item) => {
      const text = JSON.stringify(item).toLowerCase();
      return (
        text.includes(search.toLowerCase()) &&
        (grade === "All Grade" || text.includes(grade.toLowerCase()))
      );
    });
  }, [activeData, search, grade]);

  const openAdd = () => {
    setEditId(null);
    setForm(empty);
    setModal(true);
  };

  const openEdit = (item) => {
    setEditId(item.id);
    setForm({ ...empty, ...item });
    setModal(true);
  };

  const removeItem = (id) => {
    if (!confirm("Delete this item?")) return;
    save(activeData.filter((item) => item.id !== id));
  };

  const toggleExam = (id) => {
    const updated = exams.map((exam) =>
      exam.id === id ? { ...exam, open: !exam.open } : exam
    );

    setExams(updated);
    localStorage.setItem("academicExams", JSON.stringify(updated));
  };

  const submit = (e) => {
    e.preventDefault();

    let item;

    if (tab === "classes") {
      if (!form.title || !form.room || !form.teacher) return alert("Please fill all fields");

      item = {
        id: editId || Date.now(),
        title: form.title,
        room: form.room,
        students: form.students || 30,
        grade: form.grade,
        teacher: form.teacher,
        schedule: form.schedule,
      };
    }

    if (tab === "subjects") {
      if (!form.name || !form.code || !form.teacher) return alert("Please fill all fields");

      item = {
        id: editId || Date.now(),
        name: form.name,
        code: form.code,
        teacher: form.teacher,
        hrs: form.hrs,
        grade: form.grade,
      };
    }

    if (tab === "exams") {
      if (!form.title || !form.date || !form.subject) return alert("Please fill all fields");

      item = {
        id: editId || Date.now(),
        title: form.title,
        status: form.status,
        date: form.date,
        grade: form.grade,
        subject: form.subject,
        passed: form.passed,
        open: editId ? exams.find((e) => e.id === editId)?.open || false : false,
        results: editId ? exams.find((e) => e.id === editId)?.results || [] : [],
      };
    }

    const updated = editId
      ? activeData.map((x) => (x.id === editId ? item : x))
      : [item, ...activeData];

    save(updated);
    setModal(false);
    setEditId(null);
    setForm(empty);
    alert(editId ? "Updated Successfully" : "Added Successfully");
  };

  const timetableSets = [
  ["Mathematics", "Physics", "English Lit.", "World History", "Mathematics"],
  ["English Lit.", "Physics", "Biology", "Mathematics", "Geography"],
  ["Chemistry", "World History", "Add Period", "English Lit.", "Physics"],
  ["Chemistry", "World History", "Add Period", "English Lit.", "Physics"],
];
  return (
    <div className="academicPage">
      <div className="academicTop">
        <div>
          <h1>Academic Management</h1>
          <p>Classes, subject , Timetable and exams</p>
        </div>

        {tab !== "timetable" && (
          <button className="blueBtn" onClick={openAdd}>
            + Add {tab === "classes" ? "Class" : tab === "subjects" ? "Subject" : "Exam"}
          </button>
        )}
      </div>

      <div className="academicTabs">
        <button className={tab === "classes" ? "active" : ""} onClick={() => setTab("classes")}>
          <TabIcon type="class" /> Classes & sections
        </button>

        <button className={tab === "subjects" ? "active" : ""} onClick={() => setTab("subjects")}>
          <TabIcon type="subject" /> Subjects
        </button>

        <button className={tab === "timetable" ? "active" : ""} onClick={() => setTab("timetable")}>
          <TabIcon type="time" /> Timetable
        </button>

        <button className={tab === "exams" ? "active" : ""} onClick={() => setTab("exams")}>
          <TabIcon type="exam" /> Exams & Results
        </button>
      </div>

      {tab !== "classes" && (
        <div className="academicFilters">
          <div className="academicSearch">
            <span>🔍</span>
            <input
              placeholder="Search by name or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select value={grade} onChange={(e) => setGrade(e.target.value)}>
            <option>All Grade</option>
            <option>Grade 3</option>
            <option>Grade 4</option>
            <option>Grade 5</option>
            <option>Grade 6</option>
            <option>Grade 7</option>
            <option>Grade 8</option>
          </select>
        </div>
      )}

      {tab === "classes" && (
        <div className="classGrid">
          {filtered.map((c) => (
            <div className="classCard" key={c.id}>
              <div className="classCardTop">
                <span className="roundIcon">
                  <TabIcon type="class" />
                </span>

                <div className="cardActions">
                  <button onClick={() => openEdit(c)}>
                    <EditIcon />
                  </button>

                  <button className="red" onClick={() => removeItem(c.id)}>
                    <TrashIcon />
                  </button>
                </div>
              </div>

              <h2>{c.title}</h2>
              <p>{c.room}</p>

              <div className="studentLine">
                ♙ {c.students} Students
                <span>{c.grade}</span>
              </div>

              <hr />

              <small>
                Class Teacher: <b>{c.teacher}</b>
              </small>

              <small>
                Schedule: <b>{c.schedule}</b>
              </small>
            </div>
          ))}
        </div>
      )}

      {tab === "subjects" && (
        <div className="subjectTable">
          <table>
            <thead>
              <tr>
                <th>Subject Name</th>
                <th>Code</th>
                <th>Teacher</th>
                <th>Hrs/Wk</th>
                <th>Grade</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td><b>{s.name}</b></td>
                  <td><span className="codeBadge">{s.code}</span></td>
                  <td><span className="teacherBadge">{s.teacher}</span></td>
                  <td><span className="hourBadge">● {s.hrs}</span></td>
                  <td>{s.grade}</td>
                  <td>
                    <button className="iconOnly" onClick={() => openEdit(s)}>
                      <EditIcon />
                    </button>
                    <button className="iconOnly red" onClick={() => removeItem(s.id)}>
                      <TrashIcon />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "timetable" && (
        <div className="timeTableBox">
          <div className="timeHead">
            <b>TIME</b>
            <b>MONDAY</b>
            <b>TUESDAY</b>
            <b>WEDNESDAY</b>
            <b>THURSDAY</b>
            <b>FRIDAY</b>
          </div>

          {["08:00 AM\n09:00 AM", "09:00 AM\n10:00 AM", "10:00 AM\n10:30 AM", "10:30 AM\n11:30 AM", "11:30 AM\n12:30 PM"].map((time, row) => (
            <div className="timeRow" key={row}>
              <div className="time">
                {time.split("\n").map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              {row === 2 ? (
                <div className="lunch">LUNCH BREAK</div>
              ) : (
                timetableSets[row > 2 ? row - 1 : row].map((sub, col) => (
                  <div className={`period p${col}`} key={`${row}-${col}`}>
                    <b>{sub}</b>
                    <span>♙ {col % 2 === 0 ? "Mr. Anderson" : "Dr. Banner"}</span>
                    <span>◎ Room {101 + col}</span>
                  </div>
                ))
              )}
            </div>
          ))}
        </div>
      )}

      {tab === "exams" && (
        <div className="examList">
          {filtered.map((exam) => (
            <div className="examCard" key={exam.id}>
              <div className="examHeader">
                <span className="roundIcon">
                  <TabIcon type="class" />
                </span>

                <div className="examText">
                  <h2>
                    {exam.title} <label>{exam.status}</label>
                  </h2>
                  <p>
                    {exam.date} · {exam.grade} · {exam.subject}
                    {exam.passed && <b>{exam.passed}</b>}
                  </p>
                </div>

                <div className="cardActions">
                  <button onClick={() => openEdit(exam)}>
                    <EditIcon />
                  </button>

                  <button className="red" onClick={() => removeItem(exam.id)}>
                    <TrashIcon />
                  </button>

                  <button className="arrowBtn" onClick={() => toggleExam(exam.id)}>
                    <ArrowIcon open={exam.open} />
                  </button>
                </div>
              </div>

              {exam.open && (
                <div className="resultTable">
                  <table>
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Student</th>
                        <th>Marks</th>
                        <th>%</th>
                        <th>Grade</th>
                        <th>Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {exam.results.length === 0 ? (
                        <tr>
                          <td colSpan="6">No results added</td>
                        </tr>
                      ) : (
                        exam.results.map((r, index) => (
                          <tr key={index} className={r[3] === "Fail" ? "failRow" : ""}>
                            <td>{index + 1}</td>
                            <td>{r[0]}</td>
                            <td><b>{r[1]}</b>/100</td>
                            <td className={r[3] === "Fail" ? "redText" : ""}>{r[1]}%</td>
                            <td><span className="gradeMini">{r[2]}</span></td>
                            <td>
                              <span className={r[3] === "Fail" ? "failBadge" : "passBadge"}>
                                {r[3]}
                              </span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {modal && (
        <div className="modal">
          <form className="academicModal" onSubmit={submit}>
            <h2>
              {editId ? "Edit" : "Add"}{" "}
              {tab === "classes" ? "Class" : tab === "subjects" ? "Subject" : "Exam"}
            </h2>

            {tab === "classes" && (
              <div className="formGrid">
                <label>
                  Class Title
                  <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                </label>

                <label>
                  Room
                  <input value={form.room} onChange={(e) => setForm({ ...form, room: e.target.value })} />
                </label>

                <label>
                  Students
                  <input value={form.students} onChange={(e) => setForm({ ...form, students: e.target.value })} />
                </label>

                <label>
                  Grade
                  <select value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })}>
                    <option>Grade 3</option>
                    <option>Grade 4</option>
                    <option>Grade 5</option>
                    <option>Grade 6</option>
                    <option>Grade 7</option>
                    <option>Grade 8</option>
                  </select>
                </label>

                <label>
                  Teacher
                  <input value={form.teacher} onChange={(e) => setForm({ ...form, teacher: e.target.value })} />
                </label>

                <label>
                  Schedule
                  <select value={form.schedule} onChange={(e) => setForm({ ...form, schedule: e.target.value })}>
                    {schedules.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
              </div>
            )}

            {tab === "subjects" && (
              <div className="formGrid">
                <label>
                  Subject Name
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </label>

                <label>
                  Code
                  <input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} />
                </label>

                <label>
                  Teacher
                  <input value={form.teacher} onChange={(e) => setForm({ ...form, teacher: e.target.value })} />
                </label>

                <label>
                  Hours/Week
                  <input value={form.hrs} onChange={(e) => setForm({ ...form, hrs: e.target.value })} />
                </label>

                <label>
                  Grade
                  <select value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })}>
                    <option>Grade 3</option>
                    <option>Grade 4</option>
                    <option>Grade 5</option>
                    <option>Grade 6</option>
                    <option>Grade 7</option>
                    <option>Grade 8</option>
                  </select>
                </label>
              </div>
            )}

            {tab === "exams" && (
              <div className="formGrid">
                <label>
                  Exam Title
                  <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                </label>

                <label>
                  Date
                  <input value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                </label>

                <label>
                  Subject
                  <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
                </label>

                <label>
                  Grade
                  <input value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} />
                </label>

                <label>
                  Status
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                    <option>Completed</option>
                    <option>Scheduled</option>
                    <option>Planning</option>
                    <option>Upcoming</option>
                  </select>
                </label>

                <label>
                  Passed
                  <input value={form.passed} onChange={(e) => setForm({ ...form, passed: e.target.value })} />
                </label>
              </div>
            )}

            <div className="modalBtns">
              <button type="button" className="cancelBtn" onClick={() => setModal(false)}>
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