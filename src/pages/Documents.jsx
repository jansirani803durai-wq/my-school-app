import { useMemo, useState } from "react";
import { useSchool } from "../context/SchoolContext.jsx";


const initialDocuments = [
  { id: 1, title: "Enrollment Certificate - Liam Smith", student: "Liam Smith", date: "2026-03-01", size: "245KB", by: "Admin Office", type: "Certificates" },
  { id: 2, title: "Grade 6 Report Card - Emily Brown", student: "Emily Brown", date: "2026-02-28", size: "180KB", by: "Robert Chen", type: "Report Card" },
  { id: 3, title: "School Calendar 2026", student: "-", date: "2026-01-10", size: "520KB", by: "Principal", type: "Other" },
  { id: 4, title: "Student ID - Noah Johnson", student: "Noah Johnson", date: "2026-04-01", size: "95KB", by: "Admin Office", type: "ID Card" },
  { id: 5, title: "Merit Certificate - Emily Brown", student: "Emily Brown", date: "2026-03-15", size: "210KB", by: "Principal", type: "Certificates" },
  { id: 6, title: "Attendance Certificate - Noah Johnson", student: "Noah Johnson", date: "2026-03-20", size: "195KB", by: "Admin Office", type: "Certificates" },
  { id: 7, title: "Grade 5 Report Card - Ethan Jones", student: "Ethan Jones", date: "2026-02-10", size: "165KB", by: "Sarah Connor", type: "Report Card" },
  { id: 8, title: "Staff Attendance Sheet - April", student: "Staff", date: "2026-04-01", size: "88KB", by: "HR Department", type: "Other" },
  { id: 9, title: "Fee Receipt - Olivia Williams", student: "Olivia Williams", date: "2026-04-05", size: "72KB", by: "Accounts Office", type: "Other" },
  { id: 10, title: "Student photo - Sophia Martinez", student: "Sophia Martinez", date: "2026-02-15", size: "312KB", by: "Admin Office", type: "ID Card" },
  { id: 11, title: "Transfer Certificate - Ava Davis", student: "Ava Davis", date: "2026-03-22", size: "240KB", by: "Admin Office", type: "Certificates" },
  { id: 12, title: "Medical Record - Mason Garcia", student: "Mason Garcia", date: "2026-01-30", size: "135KB", by: "School Nurse", type: "Other" },
];

const certificateCards = [
  { id: 1, title: "Merit Certificate", name: "Emily Brown", date: "2026-03-15", tag: "Merit", icon: "award" },
  { id: 2, title: "Completion Certificate", name: "Liam Smith", date: "2026-03-15", tag: "Completion", icon: "cap" },
  { id: 3, title: "Attendance Certificate", name: "Naoh Johnson", date: "2026-03-15", tag: "Attendance", icon: "shield" },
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
    folder: <svg {...common}><path d="M3 7h6l2 2h10v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" /></svg>,
    file: <svg {...common}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="M9 15h6" /><path d="M9 18h4" /></svg>,
    certificate: <svg {...common}><circle cx="12" cy="8" r="4" /><path d="M8.5 12.5 7 22l5-3 5 3-1.5-9.5" /></svg>,
    id: <svg {...common}><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2" /><path d="M7 15h4" /><path d="M14 9h4" /><path d="M14 13h4" /></svg>,
    upload: <svg {...common}><path d="M12 16V3" /><path d="M7 8l5-5 5 5" /><path d="M4 21h16" /></svg>,
    download: <svg {...common}><path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M4 21h16" /></svg>,
    trash: <svg {...common}><path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="M19 6l-1 15H6L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /></svg>,
    search: <svg {...common}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>,
    calendar: <svg {...common}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M8 2v4" /><path d="M16 2v4" /><path d="M3 10h18" /></svg>,
    award: <svg {...common}><circle cx="12" cy="8" r="4" /><path d="M8.5 12.5 7 22l5-3 5 3-1.5-9.5" /></svg>,
    cap: <svg {...common}><path d="M12 3 3 8l9 5 9-5-9-5z" /><path d="M6 10v5c0 2 3 4 6 4s6-2 6-4v-5" /></svg>,
    shield: <svg {...common}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
  };

  return icons[name] || icons.file;
}

export default function Documents() {
  const [tab, setTab] = useState("all");
  const [type, setType] = useState("All Types");
  const [search, setSearch] = useState("");
  const { documents, setDocuments } = useSchool();
  const [showDocModal, setShowDocModal] = useState(false);
  const [docForm, setDocForm] = useState({
  title: "",
  student: "",
  type: "Other",
  by: "Admin Office",
  });

  const filteredDocs = useMemo(() => {
    return documents.filter((doc) => {
      const matchTab =
        tab === "all" ||
        (tab === "records" && ["Report Card", "ID Card", "Other"].includes(doc.type)) ||
        (tab === "certificates" && doc.type === "Certificates");

      const matchType = type === "All Types" || doc.type === type;

      const matchSearch = `${doc.title} ${doc.student} ${doc.type}`
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchTab && matchType && matchSearch;
    });
  }, [documents, tab, type, search]);

  const saveDocs = (next) => {
    setDocuments(next);
  };

  const deleteDoc = (id) => {
    if (window.confirm("Delete this document?")) {
      saveDocs(documents.filter((doc) => doc.id !== id));
      alert("Document deleted successfully");
    }
  };

  const downloadCertificate = (doc) => {
  const html = `
<html>
<body style="font-family:Arial;padding:50px;text-align:center">
  <div style="border:10px double #3046d3;padding:60px">
    <h1 style="color:#3046d3">EDUSMART SCHOOL</h1>
    <h2>CERTIFICATE</h2>
    <p>This certificate is proudly presented to</p>
    <h1>${doc.student || doc.name}</h1>
    <p>For successfully receiving <b>${doc.title}</b></p>
    <p>Issued Date: ${doc.date}</p>
    <br><br>
    <b>Principal Signature</b>
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `${doc.title}.html`;
  a.click();

  URL.revokeObjectURL(url);
};
 const downloadDoc = (doc) => {
  const win = window.open("", "_blank");

  win.document.write(`
  <html>
  <head>
    <title>${doc.title}</title>
    <style>
      body{
        font-family:Arial;
        padding:40px;
      }
      .paper{
        border:2px solid #3046d3;
        padding:40px;
        border-radius:12px;
      }
      h1{
        color:#3046d3;
        text-align:center;
      }
    </style>
  </head>
  <body>
    <div class="paper">
      <h1>EDUSMART SCHOOL</h1>

      <h2>${doc.title}</h2>

      <p><b>Student:</b> ${doc.student}</p>
      <p><b>Date:</b> ${doc.date}</p>
      <p><b>Type:</b> ${doc.type}</p>
      <p><b>Uploaded By:</b> ${doc.by}</p>
      <p><b>Size:</b> ${doc.size}</p>

      <br><br>
      <p>Official School Document</p>
    </div>

    <script>
      window.onload = () => window.print();
    </script>
  </body>
  </html>
  `);

  win.document.close();
};
  const exportExcel = () => {
    const header = ["Title", "Student", "Date", "Size", "Uploaded By", "Type"];
    const rows = filteredDocs.map((d) => [d.title, d.student, d.date, d.size, d.by, d.type]);
    const csv = [header, ...rows].map((r) => r.map((v) => `"${v}"`).join(",")).join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "documents.csv";
    a.click();
    URL.revokeObjectURL(a.href);
    alert("Exported Successfully");
  };

  const uploadDocument = () => {
  if (!docForm.title || !docForm.student) {
    alert("Please fill all fields");
    return;
  }

  const newDoc = {
    id: Date.now(),
    title: docForm.title,
    student: docForm.student,
    date: new Date().toISOString().slice(0, 10),
    size: "100KB",
    by: docForm.by,
    type: docForm.type,
  };

  saveDocs([newDoc, ...documents]);
  setShowDocModal(false);
  setDocForm({
    title: "",
    student: "",
    type: "Other",
    by: "Admin Office",
  });

  alert("Document added successfully");
};
  
  return (
    <div className="documentsPage">
      <div className="docTop">
        <div>
          <h1>Documents</h1>
          <p>Managr students records,certificates and uploaded files</p>
        </div>

        <button className="docExportBtn" onClick={exportExcel}>
          <Icon name="upload" />
          Export Excel
        </button>
        
      </div>

      <div className="docStats">
        <div><h2>{documents.length}</h2><p>Total Documents</p></div>
        <div><h2>{documents.filter((d) => d.type === "Certificates").length}</h2><p>Total Certificates</p></div>
        <div><h2>{documents.filter((d) => d.type !== "Certificates").length}</h2><p>Students Records</p></div>
        <div><h2>{documents.filter((d) => d.type === "Other").length}</h2><p>Other files</p></div>
      </div>

      <div className="docTabs">
        <button className={tab === "all" ? "active" : ""} onClick={() => setTab("all")}>
          <Icon name="folder" /> All documents
        </button>

        <button className={tab === "records" ? "active" : ""} onClick={() => setTab("records")}>
          <Icon name="folder" /> Student records
        </button>

        <button className={tab === "certificates" ? "active" : ""} onClick={() => setTab("certificates")}>
          <Icon name="certificate" /> Certificates
        </button>
      </div>

      <div className="docFilters">
        <div className="docSearch">
          <Icon name="search" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Student or roll no......"
          />
        </div>

        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option>All Types</option>
          <option>Certificates</option>
          <option>Report Card</option>
          <option>ID Card</option>
          <option>Other</option>
        </select>

        <button onClick={() => setShowDocModal(true)} className="docAddBtn">
          + Add Document
        </button>
      </div>

      {tab === "certificates" ? (
        <div className="certificateGrid">
          {certificateCards.map((card) => (
            <div className="certificateCard" key={card.id}>
              <div className="certificateHeader">
                <span><Icon name={card.icon} /></span>
                <b>{card.tag}</b>
              </div>

              <div className="certificateBody">
                <h3>{card.title}</h3>
                <p>{card.name}</p>
                <p>Issued: {card.date}</p>

                <button onClick={() => downloadCertificate(card)}>
  <Icon name="download" />
  Download Certificate
</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="docList">
          {filteredDocs.map((doc) => (
            <div className="docRow" key={doc.id}>
              <div className="docLeft">
                <span className={`docFileIcon ${doc.type === "ID Card" ? "blue" : doc.type === "Other" ? "green" : ""}`}>
                  <Icon name={doc.type === "ID Card" ? "id" : doc.type === "Other" ? "calendar" : "file"} />
                </span>

                <div>
                  <h3>{doc.title}</h3>
                  <p>
                    {doc.student} <span>·</span> {doc.date} <span>·</span> {doc.size} <span>·</span> By {doc.by}
                  </p>
                </div>
              </div>

              <div className="docActions">
                <span className={`docBadge ${doc.type.replaceAll(" ", "").toLowerCase()}`}>
                  {doc.type}
                </span>

               <button
  onClick={() =>
    doc.type === "Certificates"
      ? downloadCertificate(doc)
      : downloadDoc(doc)
  }
>
  <Icon name="download" />
</button>

                <button className="delete" onClick={() => deleteDoc(doc.id)}>
                  <Icon name="trash" />
                </button>
              </div>
            </div>
          ))}

          {filteredDocs.length === 0 && <p className="emptyText">No documents found</p>}
        </div>
      )}
      {showDocModal && (
  <div className="modal">
    <div className="docModal">
      <h2>Add Document</h2>

      <label>
        Document Title
        <input
          value={docForm.title}
          onChange={(e) => setDocForm({ ...docForm, title: e.target.value })}
          placeholder="Enter document title"
        />
      </label>

      <label>
        Student Name
        <input
          value={docForm.student}
          onChange={(e) => setDocForm({ ...docForm, student: e.target.value })}
          placeholder="Enter student name"
        />
      </label>

      <label>
        Document Type
        <select
          value={docForm.type}
          onChange={(e) => setDocForm({ ...docForm, type: e.target.value })}
        >
          <option>Certificates</option>
          <option>Report Card</option>
          <option>ID Card</option>
          <option>Other</option>
        </select>
      </label>

      <label>
        Uploaded By
        <input
          value={docForm.by}
          onChange={(e) => setDocForm({ ...docForm, by: e.target.value })}
          placeholder="Admin Office"
        />
      </label>

      <div className="modalBtns">
        <button
          type="button"
          className="cancelBtn"
          onClick={() => setShowDocModal(false)}
        >
          Cancel
        </button>

        <button
          type="button"
          className="submitStudentBtn"
          onClick={uploadDocument}
        >
          Add Document
        </button>
      </div>
    </div>
  </div>
)}
    </div>
  );
}