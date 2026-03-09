import { useState, useEffect } from "react";
import { X, User, Mail, Hash, BookOpen } from "lucide-react";
import styles from "./StudentModal.module.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PREDEFINED_COURSES = [
  "Computer Science",
  "Data Science",
  "Physics",
  "Chemistry",
  "Mathematics",
  "Biology",
  "Economics",
  "Engineering",
  "Business Admin"
];

const empty = { name: "", email: "", age: "", course: "" };

function Field({ label, icon: Icon, error, children }) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>
        <Icon size={13} className={styles.labelIcon} />
        {label}
      </label>
      {children}
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}

export default function StudentModal({ mode, student, onClose, onSubmit }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (mode === "edit" && student) {
      setForm({ name: student.name, email: student.email, age: String(student.age), course: student.course });
    } else {
      setForm(empty);
    }
    setErrors({});
  }, [mode, student]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    else if (form.name.trim().length < 2) e.name = "Name must be at least 2 characters";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!EMAIL_RE.test(form.email)) e.email = "Enter a valid email address";
    if (!form.age) e.age = "Age is required";
    else if (isNaN(form.age) || +form.age < 5 || +form.age > 100) e.age = "Age must be between 5 and 100";
    if (!form.course.trim()) e.course = "Course is required";
    return e;
  };

  const handleChange = (key, val) => {
    setForm((p) => ({ ...p, [key]: val }));
    if (errors[key]) setErrors((p) => ({ ...p, [key]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitting(true);
    setTimeout(() => {
      onSubmit({ ...form, age: +form.age });
      setSubmitting(false);
      // Parent (App.jsx) closes the modal via setModal(null) inside handleModalSubmit
    }, 300);
  };

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal} role="dialog" aria-modal="true" aria-label={mode === "edit" ? "Edit Student" : "Add Student"}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.headerIcon}>
              <User size={20} />
            </div>
            <div>
              <h2 className={styles.title}>{mode === "edit" ? "Edit Student" : "Add New Student"}</h2>
              <p className={styles.subtitle}>{mode === "edit" ? "Update the student's information" : "Fill in the details below"}</p>
            </div>
          </div>
          <button className={styles.closeBtn} onClick={onClose} id="modal-close-btn" aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <div className={styles.grid}>
            <Field label="Full Name" icon={User} error={errors.name}>
              <input
                id="input-name"
                className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="e.g. Aarav Sharma"
              />
            </Field>

            <Field label="Email Address" icon={Mail} error={errors.email}>
              <input
                id="input-email"
                type="email"
                className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="student@example.com"
              />
            </Field>

            <Field label="Age" icon={Hash} error={errors.age}>
              <input
                id="input-age"
                type="number"
                className={`${styles.input} ${errors.age ? styles.inputError : ""}`}
                value={form.age}
                onChange={(e) => handleChange("age", e.target.value)}
                placeholder="e.g. 20"
                min={5}
                max={100}
              />
            </Field>

            <Field label="Course" icon={BookOpen} error={errors.course}>
              <select
                id="select-course"
                className={`${styles.input} ${errors.course ? styles.inputError : ""}`}
                value={form.course}
                onChange={(e) => handleChange("course", e.target.value)}
              >
                <option value="" disabled>Select a course</option>
                {PREDEFINED_COURSES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </Field>
          </div>

          <div className={styles.footer}>
            <button type="button" className={styles.cancelBtn} onClick={onClose} id="modal-cancel-btn">
              Cancel
            </button>
            <button type="submit" className={styles.submitBtn} disabled={submitting} id="modal-submit-btn">
              {submitting ? (
                <span className={styles.spinner} />
              ) : (
                mode === "edit" ? "Save Changes" : "Add Student"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
