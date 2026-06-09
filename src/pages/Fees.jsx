import { useMemo, useState } from "react";
import { useSchool } from "../context/SchoolContext.jsx";

const defaultCategories = [
  { id: 1, name: "Tuition Fee", grade: "Grade 3-5", amount: 5200, type: "Annual" },
  { id: 2, name: "Activity Fee", grade: "Grade 3-8", amount: 800, type: "Annual" },
  { id: 3, name: "Transport Fee", grade: "Grade 3-8", amount: 1200, type: "Annual" },
  { id: 4, name: "Library Fee", grade: "Grade 3-8", amount: 400, type: "Annual" },
  { id: 5, name: "Lab Fee", grade: "Grade 6-8", amount: 600, type: "Annual" },
  { id: 6, name: "Sports Fee", grade: "Grade 3-8", amount: 350, type: "Quarterly" },
];

const defaultPayments = [
  { id: 1, student: "Liam Smith", sid: "STD-10231", grade: "Grade 5 - A", feeType: "Tuition", receipt: "REC-8821", amount: 2500, paidDate: "15 Oct 2024", status: "Paid", method: "Online" },
  { id: 2, student: "John Smith", sid: "STD-10245", grade: "Grade 6 - B", feeType: "Transport", receipt: "-", amount: 450, paidDate: "-", status: "Pending", method: "-" },
  { id: 3, student: "Michael Chang", sid: "STD-10258", grade: "Grade 4 - C", feeType: "Exam", receipt: "-", amount: 150, paidDate: "-", status: "Overdue", method: "-" },
  { id: 4, student: "Sophia Patel", sid: "STD-10262", grade: "Grade 7 - C", feeType: "Tuition", receipt: "REC-8841", amount: 2200, paidDate: "07 Oct 2024", status: "Paid", method: "Online" },
  { id: 5, student: "Sophia Martinez", sid: "STD-10263", grade: "Grade 5 - A", feeType: "Library", receipt: "REC-8842", amount: 2200, paidDate: "07 Oct 2024", status: "Paid", method: "Cash" },
  { id: 6, student: "Ethan Jones", sid: "STD-10264", grade: "Grade 6 - A", feeType: "Tuition", receipt: "-", amount: 2200, paidDate: "-", status: "Overdue", method: "-" },
  { id: 7, student: "Ava Davis", sid: "STD-10265", grade: "Grade 8 - A", feeType: "Activity", receipt: "REC-8843", amount: 2200, paidDate: "07 Oct 2024", status: "Paid", method: "Bank transfer" },
];

function EditIcon() {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" /></svg>;
}

function TrashIcon() {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6M14 11v6M9 6V4h6v2" /></svg>;
}

function FeeIcon() {
  return <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="#3046d3" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2 3 7l9 5 9-5-9-5Z" /><path d="m3 12 9 5 9-5" /><path d="m3 17 9 5 9-5" /></svg>;
}
function FeeStructureIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.2"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15Z" />
      <path d="M8 7h8" />
      <path d="M8 11h8" />
    </svg>
  );
}

function PaymentIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.2"
      strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
      <circle cx="17" cy="14" r="1" />
    </svg>
  );
}

function PendingIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.2"
      strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M9 3v4" />
      <path d="M15 3v4" />
      <path d="M8 11h8" />
      <path d="M8 15h5" />
    </svg>
  );
}

export default function Fees() {
  const [tab, setTab] = useState("structure");
  const [categories, setCategories] = useState(() => JSON.parse(localStorage.getItem("feeCategories")) || defaultCategories);
  const { fees: payments, setFees: setPayments } = useSchool();
  const [search, setSearch] = useState("");
  const [month, setMonth] = useState("All Months");
  const [monthOpen, setMonthOpen] = useState(false);
  const [modal, setModal] = useState(false);
  const [editId, setEditId] = useState(null);
  

  const empty = {
    name: "",
    grade: "Grade 3-8",
    amount: "",
    type: "Annual",
    student: "",
    sid: "",
    feeType: "Tuition",
    receipt: "",
    paidDate: "",
    status: "Paid",
    method: "Online",
  };

  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

const validateForm = () => {
  const newErrors = {};
  const nameRegex = /^[A-Za-z ]{3,}$/;
  const sidRegex = /^STD-\d{5}$/;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (tab === "structure") {
    if (!form.name.trim()) newErrors.name = "Fee name is required";
    if (!form.grade.trim()) newErrors.grade = "Grade is required";
    if (!form.amount || Number(form.amount) <= 0) newErrors.amount = "Enter valid amount";
  } else {
    if (!form.student.trim()) newErrors.student = "Student name is required";
    else if (!nameRegex.test(form.student.trim())) newErrors.student = "Enter valid name";

    if (!form.sid.trim()) newErrors.sid = "Student ID is required";
    else if (!sidRegex.test(form.sid.trim())) newErrors.sid = "Format: STD-10231";

    if (!form.grade.trim()) newErrors.grade = "Grade is required";

    if (!form.amount || Number(form.amount) <= 0) newErrors.amount = "Enter valid amount";

    if (form.status === "Paid") {
      if (!form.method || form.method === "-") newErrors.method = "Select payment method";
      if (!form.paidDate.trim()) newErrors.paidDate = "Paid date is required";
      else {
        const paid = new Date(form.paidDate);
        if (isNaN(paid.getTime())) newErrors.paidDate = "Use valid date";
        else if (paid > today) newErrors.paidDate = "Future date not allowed";
      }
    }
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

  const saveCategories = (data) => {
    setCategories(data);
    localStorage.setItem("feeCategories", JSON.stringify(data));
  };

  const savePayments = (data) => {
    setPayments(data);
  
  };

  const summary = useMemo(() => {
    const collected = payments.filter(p => p.status === "Paid").reduce((a, b) => a + Number(b.amount), 0);
    const pending = payments.filter(p => p.status === "Pending").reduce((a, b) => a + Number(b.amount), 0);
    const overdue = payments.filter(p => p.status === "Overdue").reduce((a, b) => a + Number(b.amount), 0);
    return { collected, pending, overdue };
  }, [payments]);

  const filteredPayments = useMemo(() => {
    return payments.filter((p) => {
      const text = `${p.student} ${p.sid} ${p.grade} ${p.feeType} ${p.status} ${p.method}`.toLowerCase();
      const monthOk = month === "All Months" || p.paidDate.toLowerCase().includes(month.toLowerCase());
      return text.includes(search.toLowerCase()) && monthOk;
    });
  }, [payments, search, month]);

  const pendingDues = payments.filter(p => p.status === "Pending" || p.status === "Overdue");

  const openAdd = () => {
    setEditId(null);
    setForm(empty);
    setModal(true);
  };

  const openEditCategory = (item) => {
    setEditId(item.id);
    setForm({ ...empty, ...item });
    setModal(true);
  };

  const openEditPayment = (item) => {
    setEditId(item.id);
    setForm({ ...empty, ...item, name: "", type: "Annual" });
    setModal(true);
  };

  const deleteCategory = (id) => {
    if (confirm("Delete this fee category?")) {
      saveCategories(categories.filter(x => x.id !== id));
    }
  };

  const deletePayment = (id) => {
    if (confirm("Delete this payment record?")) {
      savePayments(payments.filter(x => x.id !== id));
    }
  };

  const submitForm = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (tab === "structure") {
      if (!form.student || !form.sid || !form.grade || !form.amount) return alert("Please fill all fields");

      const item = {
        id: editId || Date.now(),
        name: form.name,
        grade: form.grade,
        amount: Number(form.amount),
        type: form.type,
      };

      const updated = editId ? categories.map(x => x.id === editId ? item : x) : [item, ...categories];
      saveCategories(updated);
    } else {
      if (!form.student || !form.sid || !form.grade || !form.amount) return alert("Please fill all fields");

      const item = {
        id: editId || Date.now(),
        student: form.student,
        sid: form.sid,
        grade: form.grade,
        feeType: form.feeType,
        receipt: form.status === "Paid" ? form.receipt || `REC-${Math.floor(1000 + Math.random() * 9000)}` : "-",
        amount: Number(form.amount),
        paidDate: form.status === "Paid" ? form.paidDate || new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "-",
        status: form.status,
        method: form.status === "Paid" ? form.method : "-",
      };

      const updated = editId ? payments.map(x => x.id === editId ? item : x) : [item, ...payments];
      savePayments(updated);
    }

    alert(editId ? "Updated Successfully" : "Added Successfully");
    setModal(false);
    setEditId(null);
    setForm(empty);
  };

  const sendReminder = (student) => {
    alert(`Reminder sent to ${student}`);
  };

  const exportExcel = () => {
    let header, data;

    if (tab === "structure") {
      header = ["Fee Name", "Grade", "Amount", "Type"];
      data = categories.map(x => [x.name, x.grade, x.amount, x.type]);
    } else if (tab === "payments") {
      header = ["Student", "Student ID", "Grade", "Fee Type", "Receipt No", "Amount", "Paid Date", "Status", "Method"];
      data = filteredPayments.map(x => [x.student, x.sid, x.grade, x.feeType, x.receipt, x.amount, x.paidDate, x.status, x.method]);
    } else {
      header = ["Student", "Student ID", "Grade", "Fee Type", "Due Amount", "Due Date", "Status"];
      data = pendingDues.map(x => [x.student, x.sid, x.grade, x.feeType, x.amount, x.paidDate, x.status]);
    }

    const csv = [header, ...data].map(row => row.map(cell => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `fees-${tab}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    alert("Exported Successfully");
  };

  return (
    <div className="feesPage">
      <div className="feesTop">
        <div>
          <h1>Fee Management</h1>
          <p>Track fees structure, payments and pending.</p>
        </div>

        <div className="feesActions">
          <button type="button" className="blueBtn addPaymentBtn" onClick={openAdd}>
            + Add Payment
          </button>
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
          
        </div>
      </div>

      <div className="feeSummary">
        <div className="feeStat collected"><span>✓</span><h2>${summary.collected.toLocaleString()}</h2><p>Total collected</p></div>
        <div className="feeStat pending"><span>₹</span><h2>${summary.pending.toLocaleString()}</h2><p>Pending/Partial</p></div>
        <div className="feeStat overdue"><span>⌂</span><h2>${summary.overdue.toLocaleString()}</h2><p>Total overdue</p></div>
      </div>

      <div className="feeTabs">
  <button
    className={tab === "structure" ? "active" : ""}
    onClick={() => setTab("structure")}
  >
    <FeeStructureIcon />
    Fee Structure
  </button>

  <button
    className={tab === "payments" ? "active" : ""}
    onClick={() => setTab("payments")}
  >
    <PaymentIcon />
    Payments
  </button>

  <button
    className={tab === "pending" ? "active" : ""}
    onClick={() => setTab("pending")}
  >
    <PendingIcon />
    Pending dues
  </button>
</div>
      {tab === "structure" && (
        <>
          <div className="sectionTitle">
            <h2>Fee Categories</h2>
            <p>Define and manage school fee categories</p>
          </div>

          <div className="feeGrid">
            {categories.map((fee) => (
              <div className="feeCard" key={fee.id}>
                <div className="feeCardTop">
                  <div className="feeName">
                    <span><FeeIcon /></span>
                    <div>
                      <h3>{fee.name}</h3>
                      <p>{fee.grade}</p>
                    </div>
                  </div>

                  <div className="feeCardActions">
                    <button onClick={() => openEditCategory(fee)}><EditIcon /></button>
                    <button className="red" onClick={() => deleteCategory(fee.id)}><TrashIcon /></button>
                  </div>
                </div>

                <div className="feeAmount">${Number(fee.amount).toLocaleString()}</div>
                <label className={fee.type === "Quarterly" ? "quarterly" : ""}>{fee.type}</label>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === "payments" && (
        <>
          <div className="feeFilters">
            <div className="feeSearch">
              🔍
              <input placeholder="Search Student or roll no......" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>

            <select value={month} onChange={(e) => setMonth(e.target.value)}>
              <option>All Months</option>
              <option>Jan</option>
              <option>Feb</option>
              <option>Mar</option>
              <option>Apr</option>
              <option>May</option>
              <option>Jun</option>
              <option>Jul</option>
              <option>Aug</option>
              <option>Sep</option>
              <option>Oct</option>
              <option>Nov</option>
              <option>Dec</option>
            </select>
          </div>

          <PaymentTable data={filteredPayments} onEdit={openEditPayment} onDelete={deletePayment} />
        </>
      )}

      {tab === "pending" && (
        <>
          <div className="sectionTitle">
            <h2>Pending Dues</h2>
            <p>{pendingDues.length} outstanding records: Total Due <b>${pendingDues.reduce((a, b) => a + Number(b.amount), 0).toLocaleString()}</b></p>
          </div>

          <div className="feeTableBox">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Grade & Section</th>
                  <th>Fee Type</th>
                  <th>Due Amount</th>
                  <th>Days Overdue</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {pendingDues.map((p, i) => (
                  <tr key={p.id} className={p.status === "Overdue" ? "overdueRow" : ""}>
                    <td><StudentCell p={p} index={i} /></td>
                    <td>{p.grade}</td>
                    <td>{p.feeType}</td>
                    <td><b>${Number(p.amount).toLocaleString()}</b></td>
                    <td className="overdueDays">{p.status === "Overdue" ? `${30 + i * 7}D` : "-"}</td>
                    <td>{p.status === "Overdue" ? "2026-03-15" : "2026-04-15"}</td>
                    <td><StatusBadge status={p.status} /></td>
                    <td><button className="reminderBtn" onClick={() => sendReminder(p.student)}>♙ Reminder</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {modal && (
        <div className="modal">
          <form className="feeModal" onSubmit={submitForm}>
            <h2>{editId ? "Edit" : "Add"} {tab === "structure" ? "Fee Category" : "Payment"}</h2>

            {tab === "structure" ? (
              <div className="formGrid">
                <label>Fee Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
                <label>Grade<input value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} /></label>
                <label>Amount<input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} /></label>
                <label>Type<select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option>Annual</option><option>Quarterly</option><option>Monthly</option></select></label>
              </div>
            ) : (
              <div className="formGrid">
                <label>Student Name<input value={form.student} onChange={(e) => setForm({ ...form, student: e.target.value })} /></label>
                <label>Student ID<input value={form.sid} onChange={(e) => setForm({ ...form, sid: e.target.value })} /></label>
                <label>Grade<input value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} /></label>
                <label>Fee Type<select value={form.feeType} onChange={(e) => setForm({ ...form, feeType: e.target.value })}><option>Tuition</option><option>Transport</option><option>Exam</option><option>Library</option><option>Activity</option><option>Lab Fee</option></select></label>
                <label>Amount<input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} /></label>
                <label>Status<select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}><option>Paid</option><option>Pending</option><option>Overdue</option></select></label>
                <label>Method<select value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })}><option>Online</option><option>Cash</option><option>Bank transfer</option><option>-</option></select></label>
                <label>
  Paid Date
  <input
    type="date"
    value={form.paidDate}
    onChange={(e) => setForm({ ...form, paidDate: e.target.value })}
    disabled={form.status !== "Paid"}
  />
  {errors.paidDate && <small className="errorText">{errors.paidDate}</small>}
</label>
              </div>
            )}

            <div className="modalBtns">
              <button type="button" className="cancelBtn" onClick={() => setModal(false)}>Cancel</button>
              <button type="submit" className="submitStudentBtn">{editId ? "Update" : "Add"}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

function StudentCell({ p, index }) {
  return (
    <div className="feeStudent">
      <img src={`https://i.pravatar.cc/80?img=${index + 20}`} alt={p.student} />
      <div>
        <b>{p.student}</b>
        <span>{p.sid}</span>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  return <span className={`feeStatus ${status.toLowerCase()}`}>{status}</span>;
}

function PaymentTable({ data, onEdit, onDelete }) {
  return (
    <div className="feeTableBox">
      <h3>Student Payment Records</h3>
      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Grade & Section</th>
            <th>Fee Type</th>
            <th>Receipt No.</th>
            <th>Amount</th>
            <th>Paid Date</th>
            <th>Status</th>
            <th>Method</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.map((p, i) => (
            <tr key={p.id} className={p.status === "Overdue" ? "overdueRow" : ""}>
              <td><StudentCell p={p} index={i} /></td>
              <td>{p.grade}</td>
              <td>{p.feeType}</td>
              <td>{p.receipt}</td>
              <td><b>${Number(p.amount).toLocaleString()}</b></td>
              <td>{p.paidDate}</td>
              <td><StatusBadge status={p.status} /></td>
              <td>{p.method}</td>
              <td>
                <div className="feeRowActions">
                  <button onClick={() => onEdit(p)}><EditIcon /></button>
                  <button className="red" onClick={() => onDelete(p.id)}><TrashIcon /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}