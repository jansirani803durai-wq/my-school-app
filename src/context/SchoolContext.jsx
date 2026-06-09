import { createContext, useContext, useState } from "react";
import {
  defaultStudents,
  defaultPayments,
  defaultAttendance,
  defaultAnnouncements,
  defaultDocuments,
  defaultAcademic,
  approvals as defaultApprovals,
} from "../data/defaultData";
const SchoolContext = createContext(null);

const readStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

export function SchoolProvider({ children }) {
  const [students, setStudentsState] = useState(() =>
    readStorage("edusmartStudents", defaultStudents)
  );

  const [announcements, setAnnouncementsState] = useState(() =>
    readStorage("announcements", defaultAnnouncements)
  );

  const [approvals, setApprovalsState] = useState(() =>
    readStorage("approvalRequests", defaultApprovals)
  );

  const [attendance, setAttendanceState] = useState(() =>
    readStorage("studentAttendance", defaultAttendance)
  );

  const [documents, setDocumentsState] = useState(() =>
    readStorage("schoolDocuments", defaultDocuments)
  );

  const [fees, setFeesState] = useState(() =>
    readStorage("feePayments", defaultPayments)
  );

  const [academic, setAcademicState] = useState(() =>
    readStorage("academicData", defaultAcademic)
  );

  const [profile, setProfileState] = useState(() =>
    readStorage("schoolProfile", {
      schoolName: "Lincoin Academy",
      email: "hfdauiskf2@gmail.com",
      phone: "8493208402",
      website: "www.lincoinacademy.edu",
      address: "123 Education Drive, Springfield, IL 628501",
      board: "CBSE",
      year: "1985",
      logo: "",
    })
  );

  const setStudents = (data) => {
    setStudentsState(data);
    localStorage.setItem("edusmartStudents", JSON.stringify(data));
  };

  const setAnnouncements = (data) => {
    setAnnouncementsState(data);
    localStorage.setItem("announcements", JSON.stringify(data));
  };

  const setApprovals = (data) => {
    setApprovalsState(data);
    localStorage.setItem("approvalRequests", JSON.stringify(data));
  };

  const setAttendance = (data) => {
    setAttendanceState(data);
    localStorage.setItem("studentAttendance", JSON.stringify(data));
  };

  const setDocuments = (data) => {
    setDocumentsState(data);
    localStorage.setItem("schoolDocuments", JSON.stringify(data));
  };

  const setFees = (data) => {
    setFeesState(data);
    localStorage.setItem("feePayments", JSON.stringify(data));
  };

  const setAcademic = (data) => {
    setAcademicState(data);
    localStorage.setItem("academicData", JSON.stringify(data));
  };

  const setProfile = (data) => {
    setProfileState(data);
    localStorage.setItem("schoolProfile", JSON.stringify(data));
  };

  return (
    <SchoolContext.Provider
      value={{
        students,
        setStudents,
        announcements,
        setAnnouncements,
        approvals,
        setApprovals,
        attendance,
        setAttendance,
        documents,
        setDocuments,
        fees,
        setFees,
        profile,
        setProfile,
        academic,
        setAcademic,
      }}
    >
      {children}
    </SchoolContext.Provider>
  );
}

export function useSchool() {
  const context = useContext(SchoolContext);

  if (!context) {
    throw new Error("useSchool must be used inside SchoolProvider");
  }

  return context;
}