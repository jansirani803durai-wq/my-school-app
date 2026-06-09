import { useMemo, useRef, useState } from "react";
import { Icon } from "../components/Icons.jsx";
import { useSchool } from "../context/SchoolContext.jsx";
const defaultStudents = [
  ["Alex Johnson", "alex.j@example.com", "STU-24001", "Grade 5 - A", "Michael Johnson", "Father", "Active", "Oct 24,2023"],
  ["Sarah Williams", "sarah.w@example.com", "STU-24002", "Grade 6 - B", "Emma Williams", "Mother", "Inactive", "Oct 22,2023"],
  ["David Chen", "david.c@example.com", "STU-24003", "Grade 4 - A", "Robert Chen", "Father", "Active", "Oct 18,2023"],
  ["Maya Patel", "maya.p@example.com", "STU-24004", "Grade 7 - C", "Sanjay Patel", "Father", "Active", "Oct 15,2023"],
  ["Lucas Silva", "lucas.s@example.com", "STU-24005", "Grade 5 - A", "Maria Silva", "Mother", "Active", "Oct 10,2023"],
  ["Amina Okafor", "amina.o@example.com", "STU-24006", "Grade 6 - A", "Chinedu Okafor", "Father", "Active", "Oct 08,2023"],
  ["Omar Hassan", "omar.h@example.com", "STU-24007", "Grade 4 - B", "Layla Hassan", "Mother", "Active", "Oct 06,2023"],
  ["Yuki Tanaka", "yuki.t@example.com", "STU-24008", "Grade 7 - A", "Ken Tanaka", "Father", "Inactive", "Oct 04,2023"],
  ["Noah Fischer", "noah.f@example.com", "STU-24009", "Grade 5 - B", "Hannah Fischer", "Mother", "Active", "Oct 02,2023"],
  ["Isabella Cruz", "isabella.c@example.com", "STU-24010", "Grade 8 - A", "Daniel Cruz", "Father", "Active", "Sep 29,2023"],
  ["Arjun Mehta", "arjun.m@example.com", "STU-24011", "Grade 3 - A", "Priya Mehta", "Mother", "Active", "Sep 26,2023"],
  ["Chloe Adams", "chloe.a@example.com", "STU-24012", "Grade 6 - C", "Rachel Adams", "Mother", "Inactive", "Sep 24,2023"],
  ["Kwame Mensah", "kwame.m@example.com", "STU-24013", "Grade 5 - C", "Abena Mensah", "Mother", "Active", "Sep 22,2023"],
  ["Leila Rahman", "leila.r@example.com", "STU-24014", "Grade 7 - B", "Nadia Rahman", "Mother", "Active", "Sep 19,2023"],
  ["Ethan Lim", "ethan.l@example.com", "STU-24015", "Grade 4 - C", "Grace Lim", "Mother", "Active", "Sep 16,2023"],
  ["Sofia Whitecloud", "sofia.w@example.com", "STU-24016", "Grade 8 - B", "Aaron Whitecloud", "Father", "Inactive", "Sep 14,2023"],
  ["Benjamin Scott", "ben.s@example.com", "STU-24017", "Grade 3 - B", "Laura Scott", "Mother", "Active", "Sep 12,2023"],
  ["Olivia Novak", "olivia.n@example.com", "STU-24018", "Grade 5 - B", "Marek Novak", "Father", "Active", "Sep 10,2023"],
  ["Jun Park", "jun.p@example.com", "STU-24019", "Grade 8 - C", "Hana Park", "Mother", "Active", "Sep 08,2023"],
  ["Zara Bello", "zara.b@example.com", "STU-24020", "Grade 5 - A", "Fatima Bello", "Mother", "Active", "Sep 06,2023"],
  ["Mateo Rivera", "mateo.r@example.com", "STU-24021", "Grade 3 - C", "Camila Rivera", "Mother", "Inactive", "Sep 04,2023"],
  ["Nina Reyes", "nina.r@example.com", "STU-24022", "Grade 6 - B", "Jose Reyes", "Father", "Active", "Sep 02,2023"],
  ["Rohan Kapoor", "rohan.k@example.com", "STU-24023", "Grade 4 - A", "Anita Kapoor", "Mother", "Active", "Aug 30,2023"],
  ["Amira Said", "amira.s@example.com", "STU-24024", "Grade 8 - A", "Samir Said", "Father", "Active", "Aug 28,2023"],
  ["Liam Petrov", "liam.p@example.com", "STU-24025", "Grade 7 - A", "Elena Petrova", "Mother", "Inactive", "Aug 24,2023"],
].map((s, i) => ({
  id: i + 1,
  name: s[0],
  email: s[1],
  studentId: s[2],
  grade: s[3],
  guardian: s[4],
  relation: s[5],
  status: s[6],
  date: s[7],
  photo: `https://i.pravatar.cc/80?img=${i + 11}`,
}));

function UploadIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v12" />
      <path d="M7 10l5 5 5-5" />
      <path d="M5 21h14" />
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
      <path d="M10 11v6" />
      <path d="M14 11v6" />
      <path d="M9 6V4h6v2" />
    </svg>
  );
}

export default function Students() {
  const fileInputRef = useRef(null);
  const photoInputRef = useRef(null);
  const [userTab, setUserTab] = useState("students");

  const { students, setStudents } = useSchool();

  const [search, setSearch] = useState("");
  const [grade, setGrade] = useState("All Grade");
  const [status, setStatus] = useState("All Status");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const emptyForm = {
  firstName: "",
  lastName: "",
  name: "",
  email: "",
  phone: "",
  dob: "",
  grade: "",
  section: "",
  guardian: "",
  parentPhone: "",
  relation: "Father",
  status: "Active",
  photo: "",
};

  const [form, setForm] = useState(emptyForm);

  const saveStudents = (data) => {
    setStudents(data);
    localStorage.setItem("edusmartStudents", JSON.stringify(data));
    localStorage.setItem("edusmartStudentCount", String(data.length));
  };

  const filtered = useMemo(() => {
    return students.filter((s) => {
      const text = `${s.name} ${s.email} ${s.studentId} ${s.grade} ${s.guardian}`.toLowerCase();

      return (
        text.includes(search.toLowerCase()) &&
        (grade === "All Grade" || s.grade.includes(grade)) &&
        (status === "All Status" || s.status === status)
      );
    });
  }, [students, search, grade, status]);
  const staffData = [
  ["Sarah Johnson", "sarah.j@lincoinacademy.edu", "English Teacher", "Academic"],
  ["Robert Chen", "robert.c@lincoinacademy.edu", "Mathematics Teacher", "Academic"],
  ["Emily Davis", "emily.d@lincoinacademy.edu", "Science Teacher", "Academic"],
  ["Michael Brown", "michael.b@lincoinacademy.edu", "Computer Instructor", "IT"],
  ["Jessica Wilson", "jessica.w@lincoinacademy.edu", "Accountant", "Finance"],
];

const filteredStaff = staffData.filter((s) =>
  `${s[0]} ${s[1]} ${s[2]} ${s[3]}`
    .toLowerCase()
    .includes(search.toLowerCase())
);

const parentData = [
  ["Michael Johnson", "michael.j@example.com", "Alex Johnson", "Father"],
  ["Emma Williams", "emma.w@example.com", "Sarah Williams", "Mother"],
  ["Robert Chen", "robert.c@example.com", "David Chen", "Father"],
  ["Sanjay Patel", "sanjay.p@example.com", "Maya Patel", "Father"],
  ["Maria Silva", "maria.s@example.com", "Lucas Silva", "Mother"],
];

const filteredParents = parentData.filter((p) =>
  `${p[0]} ${p[1]} ${p[2]} ${p[3]}`
    .toLowerCase()
    .includes(search.toLowerCase())
);
  const openAdd = () => {
    setEditId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (student) => {
  const names = student.name.split(" ");

  setEditId(student.id);
  setForm({
    ...emptyForm,
    firstName: names[0] || "",
    lastName: names.slice(1).join(" ") || "",
    email: student.email,
    grade: student.grade,
    guardian: student.guardian,
    relation: student.relation,
    status: student.status,
    photo: student.photo,
  });
  setShowModal(true);
};

  const submitStudent = (e) => {
  e.preventDefault();

  const fullName = `${form.firstName} ${form.lastName}`.trim();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[0-9]{10}$/;
if (!form.firstName.trim()) return alert("First Name is required");
if (!form.lastName.trim()) return alert("Last Name is required");
if (!form.email.trim()) return alert("Email is required");
if (!emailRegex.test(form.email)) return alert("Enter valid email");
// Name should not contain numbers
if (/\d/.test(form.firstName))
  return alert("First Name cannot contain numbers");

if (/\d/.test(form.lastName))
  return alert("Last Name cannot contain numbers");

// Future date not allowed
const today = new Date().toISOString().split("T")[0];

if (form.dob > today)
  return alert("Future date of birth is not allowed");
if (!phoneRegex.test(form.phone)) return alert("Phone number must be 10 digits");
if (!form.dob.trim()) return alert("Date of birth is required");
if (!form.grade.trim()) return alert("Grade/Class is required");
if (!form.section.trim()) return alert("Section is required");
if (!form.guardian.trim()) return alert("Parent Name is required");
if (!phoneRegex.test(form.parentPhone))
  return alert("Parent phone must be 10 digits");

  // below old save code continue...
    if (editId) {
  const updated = students.map((s) =>
    s.id === editId
      ? {
          ...s,
          ...form,
          name: fullName,
          photo: form.photo || s.photo,
        }
      : s
  );

  saveStudents(updated);
  alert("Student Updated Successfully");

    } else {
      const nextId = students.length + 1;

      const newStudent = {
        id: Date.now(),
        name: `${form.firstName} ${form.lastName}`.trim(),
        email: form.email,
        studentId: `STU-${24000 + nextId}`,
        grade: form.grade,
        guardian: form.guardian,
        relation: form.relation,
        status: form.status,
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }),
        photo: form.photo || `https://i.pravatar.cc/80?img=${(nextId % 60) + 1}`,
      };

      saveStudents([newStudent, ...students]);
      alert("Student Added Successfully");
    }

    setShowModal(false);
    setEditId(null);
    setForm(emptyForm);
  };

  const deleteStudent = (id) => {
    if (confirm("Delete this student?")) {
      saveStudents(students.filter((s) => s.id !== id));
    }
  };

  const importExcel = () => {
  alert("Imported Successfully");
};

  const handleExcelImport = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = (evt) => {
      const text = evt.target.result;
      const lines = text.split("\n").filter((line) => line.trim() !== "");

      if (lines.length <= 1) {
        alert("Imported successfully");
        return;
      }

      const headers = lines[0].split(",").map((h) => h.trim());

      const rows = lines.slice(1).map((line) => {
        const values = line.split(",").map((v) => v.trim());

        return headers.reduce((obj, key, index) => {
          obj[key] = values[index] || "";
          return obj;
        }, {});
      });

      const importedStudents = rows.map((row, index) => {
        const nextId = students.length + index + 1;

        return {
          id: Date.now() + index,
          name: row.Name || row.name || row.StudentName || `Student ${nextId}`,
          email: row.Email || row.email || `student${nextId}@example.com`,
          studentId: row.StudentID || row.studentId || row.ID || `STU-${24000 + nextId}`,
          grade: row.Grade || row.grade || row.Class || "Grade 5 - A",
          guardian: row.Guardian || row.Parent || row.ParentName || "Parent Name",
          relation: row.Relation || row.relation || "Father",
          status: row.Status || row.status || "Active",
          date:
            row.Date ||
            row.JoinedDate ||
            new Date().toLocaleDateString("en-US", {
              month: "short",
              day: "2-digit",
              year: "numeric",
            }),
          photo: `https://i.pravatar.cc/80?img=${(nextId % 60) + 1}`,
        };
      });

      saveStudents([...importedStudents, ...students]);
      alert("Imported successfully");
      e.target.value = "";
    };

    reader.readAsText(file);
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        photo: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="page userPage">
      <input
        type="file"
        ref={fileInputRef}
        accept=".csv"
        style={{ display: "none" }}
        onChange={handleExcelImport}
      />

      <div className="userHead">
        <div>
          <h1>User Management</h1>
          <p>Manage Students, Staffs and parents across the school</p>
        </div>

        <div className="userActions">
          <button className="addBtn" onClick={importExcel}>
            <UploadIcon /> Import Excel
          </button>

          <button className="blueBtn" onClick={openAdd}>
            <Icon name="plus" />
            {userTab === "students"
              ? "Add Student"
              : userTab === "staff"
              ? "Add Staff"
              : "Add Parent"}
          </button>
        </div>
      </div>
<div className="tabs">
  <button
    className={userTab === "students" ? "active" : ""}
    onClick={() => setUserTab("students")}
  >
    Students <b>{students.length}</b>
  </button>

  <button
    className={userTab === "staff" ? "active" : ""}
    onClick={() => setUserTab("staff")}
  >
    Staff <b>5</b>
  </button>

  <button
    className={userTab === "parents" ? "active" : ""}
    onClick={() => setUserTab("parents")}
  >
    Parents <b>5</b>
  </button>
</div>

      <div className="filters">
        <div className="studentSearch">
          <Icon name="search" />
          <input
            placeholder="Search by name or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        {userTab === "students" && (
  <select value={grade} onChange={(e) => setGrade(e.target.value)}>
    <option>All Grade</option>
    <option>Grade 3</option>
    <option>Grade 4</option>
    <option>Grade 5</option>
    <option>Grade 6</option>
    <option>Grade 7</option>
    <option>Grade 8</option>
  </select>
)}

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>All Status</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </div>

      {userTab === "staff" && (
   <div className="studentTable">
    <table>
      <thead>
        <tr>
          <th>Staff Name</th>
          <th>Email</th>
          <th>Student</th>
          <th>Relation</th>
          <th>Status</th>
        </tr>
      </thead>
       <tbody>
  {[
    ["Sarah Johnson", "sarah.j@lincoinacademy.edu", "English Teacher", "Academic"],
    ["Robert Chen", "robert.c@lincoinacademy.edu", "Mathematics Teacher", "Academic"],
    ["Emily Davis", "emily.d@lincoinacademy.edu", "Science Teacher", "Academic"],
    ["Michael Brown", "michael.b@lincoinacademy.edu", "Computer Instructor", "IT"],
    ["Jessica Wilson", "jessica.w@lincoinacademy.edu", "Accountant", "Finance"],
  ],filteredStaff.map((s, i) => (
    <tr key={i}>
      
      <td>{s[0]}</td> 
      <td>{s[1]}</td>
      <td>{s[2]}</td>
      <td>{s[3]}</td>
      <td>
        <span className="activeBadge">● Active</span>
      </td>
    </tr>
  ))}
</tbody>
    </table>
  </div>
)}

{userTab === "parents" && (
  <div className="studentTable">
    <table>
      <thead>
        <tr>
          <th>Parent Name</th>
          <th>Email</th>
          <th>Student</th>
          <th>Relation</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
  {[
    ["Michael Johnson", "michael.j@example.com", "Alex Johnson", "Father"],
    ["Emma Williams", "emma.w@example.com", "Sarah Williams", "Mother"],
    ["Robert Chen", "robert.c@example.com", "David Chen", "Father"],
    ["Sanjay Patel", "sanjay.p@example.com", "Maya Patel", "Father"],
    ["Maria Silva", "maria.s@example.com", "Lucas Silva", "Mother"],
  ], filteredParents.map((p, i) => (
    <tr key={i}>
      <td>{p[0]}</td>
      <td>{p[1]}</td>
      <td>{p[2]}</td>
      <td>{p[3]}</td>
      <td><span className="activeBadge">● Active</span></td>
    </tr>
  ))}
</tbody>
    </table>
  </div>
)}  
{userTab === "students" && (
<div className="studentTable">
        <table>
          <thead>
            <tr>
              <th>Student Details</th>
              <th>Student ID</th>
              <th>Grade/Class</th>
              <th>Guardian</th>
              <th>Status</th>
              <th>Joined Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((s) => (
              <tr key={s.id}>
                <td>
                  <div className="studentInfo">
                    <img src={s.photo} alt={s.name} />
                    <div>
                      <b>{s.name}</b>
                      <span>{s.email}</span>
                    </div>
                  </div>
                </td>

                <td>{s.studentId}</td>

                <td>
                  <span className="gradeBadge">{s.grade}</span>
                </td>

                <td>
                  <b>{s.guardian}</b>
                  <span>{s.relation}</span>
                </td>

                <td>
                  <span className={s.status === "Active" ? "activeBadge" : "inactiveBadge"}>
                    ● {s.status}
                  </span>
                </td>

                <td>{s.date}</td>

                <td>
                  <div className="actionIcons">
                    <button className="iconBtn" onClick={() => openEdit(s)}>
                      <EditIcon />
                    </button>

                    <button className="deleteIcon" onClick={() => deleteStudent(s.id)}>
                      <TrashIcon />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      

        {filtered.length === 0 && <p className="noData">No students found</p>}
      </div>
)}
      {showModal && (
        <div className="modal">
          <form className="studentModal" onSubmit={submitStudent}>
            <h2>
  {editId
    ? userTab === "students"
      ? "Edit Student"
      : userTab === "staff"
      ? "Edit Staff"
      : "Edit Parent"
    : userTab === "students"
    ? "Add Student"
    : userTab === "staff"
    ? "Add Staff"
    : "Add Parent"}
</h2>

            <div className="uploadPhoto">
              <button
                type="button"
                className="photoCircle"
                onClick={() => photoInputRef.current.click()}
              >
                {form.photo ? (
                  <img src={form.photo} alt="Preview" />
                ) : (
                  <span>👤</span>
                )}
              </button>

              <b>Upload Photo</b>

              <input
                type="file"
                ref={photoInputRef}
                accept="image/*"
                style={{ display: "none" }}
                onChange={handlePhotoChange}
              />
            </div>
<div className="formGrid figmaStudentForm">
  <label>
    First Name
    <input
  placeholder="John"
  value={form.firstName}
  onChange={(e) =>
    setForm({
      ...form,
      firstName: e.target.value.replace(/[^A-Za-z ]/g, ""),
    })
  }
/>
  </label>

  <label>
    Last Name
    <input
  placeholder="Raj"
  value={form.lastName}
  onChange={(e) =>
    setForm({
      ...form,
      lastName: e.target.value.replace(/[^A-Za-z ]/g, ""),
    })
  }
/>
  </label>

  <label className="full">
    Email
    <input placeholder="hfdauiskf2@gmail.com" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})}/>
  </label>

  <label>
    Phone
    <input
  placeholder="8493208402"
  value={form.phone}
  maxLength="10"
  onChange={(e) =>
    setForm({
      ...form,
      phone: e.target.value.replace(/\D/g, ""),
    })
  }
/>
  </label>

  <label>
    Date of birth
    <input
  type="date"
  max={new Date().toISOString().split("T")[0]}
  value={form.dob}
  onChange={(e) =>
    setForm({
      ...form,
      dob: e.target.value,
    })
  }
/>
  </label>

  <label>
    Grade/Class
    <input placeholder="eg Grade 5" value={form.grade} onChange={(e)=>setForm({...form,grade:e.target.value})}/>
  </label>

  <label>
    Section
    <input
  placeholder="eg.A"
  value={form.section}
  onChange={(e) =>
    setForm({
      ...form,
      section: e.target.value,
    })
  }
/>
  </label>

  <h3 className="full parentTitle">Parent Information</h3>

  <label>
    Parent Name
    <input placeholder="john" value={form.guardian} onChange={(e)=>setForm({...form,guardian:e.target.value})}/>
  </label>

  <label>
    Phone Number
    <input
  placeholder="8903432890"
  value={form.parentPhone}
  maxLength="10"
  onChange={(e) =>
    setForm({
      ...form,
      parentPhone: e.target.value.replace(/\D/g, ""),
    })
  }
/>
  </label>

  <label>
    Status
    <select value={form.status} onChange={(e)=>setForm({...form,status:e.target.value})}>
      <option>Active</option>
      <option>Inactive</option>
    </select>
  </label>
</div>

            <div className="modalBtns">
              <button
                type="button"
                className="cancelBtn"
                onClick={() => {
                  setShowModal(false);
                  setEditId(null);
                  setForm(emptyForm);
                }}
              >
                Cancel
              </button>

              <button type="submit" className="submitStudentBtn">
                {editId
  ? userTab === "students"
    ? "Update Student"
    : userTab === "staff"
    ? "Update Staff"
    : "Update Parent"
  : userTab === "students"
  ? "Add Student"
  : userTab === "staff"
  ? "Add Staff"
  : "Add Parent"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}