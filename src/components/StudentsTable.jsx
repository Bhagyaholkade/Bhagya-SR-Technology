import { useState, useMemo } from "react";
import { Pencil, Trash2, Search, Plus, ChevronUp, ChevronDown, ChevronsUpDown, Loader2, UserX } from "lucide-react";
import styles from "./StudentsTable.module.css";

const COURSES_COLORS = {
  "Computer Science": "#6366f1",
  "Data Science": "#06b6d4",
  "Electrical Eng.": "#f59e0b",
  "Mathematics": "#10b981",
  "Physics": "#8b5cf6",
  "Chemistry": "#f43f5e",
  "Mechanical Eng.": "#ef4444",
};

function CourseBadge({ course }) {
  const color = COURSES_COLORS[course] ?? "#9094b8";
  return (
    <span className={styles.badge} style={{ "--badge-color": color }}>
      {course}
    </span>
  );
}

function Avatar({ name }) {
  const initials = name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();
  const hue = (name.charCodeAt(0) * 40) % 360;
  return (
    <div className={styles.avatar} style={{ "--hue": hue }}>
      {initials}
    </div>
  );
}

function SortIcon({ col, sortConfig }) {
  if (sortConfig.key !== col) return <ChevronsUpDown size={13} className={styles.sortIcon} />;
  return sortConfig.dir === "asc"
    ? <ChevronUp size={13} className={`${styles.sortIcon} ${styles.sortActive}`} />
    : <ChevronDown size={13} className={`${styles.sortIcon} ${styles.sortActive}`} />;
}

export default function StudentsTable({ students, loading, onEdit, onDelete, onAdd, onExportFiltered }) {
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: "name", dir: "asc" });
  const [page, setPage] = useState(1);
  const PER_PAGE = 5;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return students.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q) ||
      s.course.toLowerCase().includes(q)
    );
  }, [students, search]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      let va = a[sortConfig.key], vb = b[sortConfig.key];
      if (typeof va === "string") va = va.toLowerCase();
      if (typeof vb === "string") vb = vb.toLowerCase();
      if (va < vb) return sortConfig.dir === "asc" ? -1 : 1;
      if (va > vb) return sortConfig.dir === "asc" ? 1 : -1;
      return 0;
    });
  }, [filtered, sortConfig]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginated = sorted.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const handleSort = (key) => {
    setSortConfig(prev =>
      prev.key === key ? { key, dir: prev.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" }
    );
    setPage(1);
  };

  const handleSearch = (val) => { setSearch(val); setPage(1); };

  const cols = [
    { key: "name", label: "Student" },
    { key: "email", label: "Email" },
    { key: "age", label: "Age" },
    { key: "course", label: "Course" },
  ];

  return (
    <div className={styles.wrapper}>
      {/* ─── Toolbar ─── */}
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <Search size={15} className={styles.searchIcon} />
          <input
            id="table-search"
            className={styles.searchInput}
            placeholder="Search by name, email or course…"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
          />
          {search && (
            <button className={styles.clearSearch} onClick={() => handleSearch("")}>
              ×
            </button>
          )}
        </div>
        {/* Export filtered button — visible when search is active */}
        {search && onExportFiltered && (
          <button
            id="export-filtered-btn"
            className={styles.exportFilteredBtn}
            onClick={() => onExportFiltered(sorted)}
            title={`Export ${sorted.length} filtered result${sorted.length !== 1 ? "s" : ""} to Excel`}
          >
            📊 Export ({sorted.length})
          </button>
        )}
        <button id="add-student-btn" className={styles.addBtn} onClick={onAdd}>
          <Plus size={16} /> Add Student
        </button>
      </div>

      {/* ─── Results info ─── */}
      <div className={styles.info}>
        {search ? (
          <span>Showing <strong>{sorted.length}</strong> result{sorted.length !== 1 ? "s" : ""} for "<em>{search}</em>" — <span className={styles.infoHint}>📊 Export button exports this filtered view</span></span>
        ) : (
          <span><strong>{students.length}</strong> total students — use Navbar export for full data</span>
        )}
      </div>

      {/* ─── Table ─── */}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.th}>#</th>
              {cols.map(c => (
                <th key={c.key} className={`${styles.th} ${styles.sortable}`} onClick={() => handleSort(c.key)}>
                  {c.label} <SortIcon col={c.key} sortConfig={sortConfig} />
                </th>
              ))}
              <th className={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className={styles.stateCell}>
                  <Loader2 size={30} className={styles.spinner} />
                  <span>Updating…</span>
                </td>
              </tr>
            ) : paginated.length === 0 ? (
              <tr>
                <td colSpan={6} className={styles.stateCell}>
                  <UserX size={40} className={styles.emptyIcon} />
                  <span>No students found</span>
                  {search && <small>Try a different search term</small>}
                </td>
              </tr>
            ) : (
              paginated.map((s, idx) => (
                <tr key={s.id} className={styles.row}>
                  <td className={styles.td}>
                    <span className={styles.rowNum}>{(safePage - 1) * PER_PAGE + idx + 1}</span>
                  </td>
                  <td className={styles.td}>
                    <div className={styles.studentCell}>
                      <Avatar name={s.name} />
                      <span className={styles.studentName}>{s.name}</span>
                    </div>
                  </td>
                  <td className={styles.td}>
                    <a className={styles.emailLink} href={`mailto:${s.email}`}>{s.email}</a>
                  </td>
                  <td className={styles.td}>
                    <span className={styles.agePill}>{s.age}</span>
                  </td>
                  <td className={styles.td}>
                    <CourseBadge course={s.course} />
                  </td>
                  <td className={styles.td}>
                    <div className={styles.actions}>
                      <button
                        id={`edit-btn-${s.id}`}
                        className={styles.editBtn}
                        onClick={() => onEdit(s)}
                        title="Edit student"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        id={`delete-btn-${s.id}`}
                        className={styles.deleteBtn}
                        onClick={() => onDelete(s)}
                        title="Delete student"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ─── Pagination ─── */}
      {totalPages > 1 && (
        <div className={styles.pagination}>
          <button className={styles.pageBtn} disabled={safePage === 1} onClick={() => setPage(p => p - 1)}>
            ← Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button
              key={p}
              className={`${styles.pageBtn} ${p === safePage ? styles.pageActive : ""}`}
              onClick={() => setPage(p)}
            >
              {p}
            </button>
          ))}
          <button className={styles.pageBtn} disabled={safePage === totalPages} onClick={() => setPage(p => p + 1)}>
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
