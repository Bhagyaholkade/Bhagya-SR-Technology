import { useState, useCallback, useRef } from "react";
import { useStudents } from "./hooks/useStudents";
import Navbar from "./components/Navbar";
import StudentsTable from "./components/StudentsTable";
import StudentModal from "./components/StudentModal";
import ConfirmDialog from "./components/ConfirmDialog";
import StatsCards from "./components/StatsCards";
import Toast from "./components/Toast";
import { exportToExcel } from "./utils/excelExport";
import "./App.css";

export default function App() {
  const { students, loading, addStudent, updateStudent, deleteStudent } = useStudents();

  const [modal, setModal] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [toasts, setToasts] = useState([]);
  const toastId = useRef(0);

  const addToast = useCallback((message, type = "success") => {
    const id = ++toastId.current;
    setToasts(prev => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const handleAdd = () => setModal({ mode: "add" });
  const handleEdit = (student) => setModal({ mode: "edit", student });
  const handleDelete = (student) => setConfirm(student);

  const handleModalSubmit = (data) => {
    if (modal.mode === "add") {
      addStudent(data);
      addToast(`✓ ${data.name} added & saved permanently`);
    } else {
      updateStudent(modal.student.id, data);
      addToast(`✓ ${data.name} updated successfully`);
    }
    setModal(null);
  };

  const handleConfirmDelete = () => {
    deleteStudent(confirm.id);
    addToast(`${confirm.name} has been removed`, "error");
    setConfirm(null);
  };

  const handleExport = () => {
    const sorted = [...students].sort((a, b) =>
      a.name.toLowerCase().localeCompare(b.name.toLowerCase())
    );
    exportToExcel(sorted, "all_students");
    addToast(`📊 Exported all ${students.length} students to Excel`);
  };

  const handleExportFiltered = (filteredStudents) => {
    exportToExcel(filteredStudents, "filtered_students");
    addToast(`📊 Exported ${filteredStudents.length} filtered student${filteredStudents.length !== 1 ? "s" : ""} to Excel`);
  };

  return (
    <>
      <Navbar studentCount={students.length} onExport={handleExport} />

      <main className="main">
        {/* ── Hero ── */}
        <div className="hero">
          <div className="heroEyebrow">
            <span className="eyebrowDot" />
            SR Technology · Student Portal
          </div>
          <h1 className="heroTitle">
            Manage <span className="gradient-text">Students</span>
            <br />with Precision
          </h1>
          <p className="heroSub">
            Add, edit, delete and export student records — all changes are
            saved automatically and persist across sessions.
          </p>
          <div className="heroBadges">
            <span className="heroBadge">📦 Data Persists on Refresh</span>
            <span className="heroBadge heroBadgeGold">⚡ Real-time Updates</span>
            <span className="heroBadge heroBadgeCyan">📊 Excel Export</span>
          </div>
        </div>

        {/* ── Stats ── */}
        <StatsCards students={students} />

        {/* ── Table ── */}
        <StudentsTable
          students={students}
          loading={loading}
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onExportFiltered={handleExportFiltered}
        />

        {/* ── Footer branding ── */}
        <footer className="footer">
          <span className="footerBrand">SR Technology</span>
          <span className="footerSep">·</span>
          <span className="footerSub">Student Management System</span>
        </footer>
      </main>

      {modal && (
        <StudentModal
          mode={modal.mode}
          student={modal.student}
          onClose={() => setModal(null)}
          onSubmit={handleModalSubmit}
        />
      )}

      {confirm && (
        <ConfirmDialog
          student={confirm}
          onConfirm={handleConfirmDelete}
          onClose={() => setConfirm(null)}
        />
      )}

      <div className="toastContainer">
        {toasts.map(t => (
          <Toast key={t.id} message={t.message} type={t.type} onClose={() => removeToast(t.id)} />
        ))}
      </div>
    </>
  );
}
