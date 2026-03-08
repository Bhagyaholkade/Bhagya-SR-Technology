import { AlertTriangle, X } from "lucide-react";
import styles from "./ConfirmDialog.module.css";

export default function ConfirmDialog({ student, onConfirm, onClose }) {
  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.dialog} role="alertdialog" aria-modal="true">
        <div className={styles.iconWrap}>
          <AlertTriangle size={28} />
        </div>
        <h3 className={styles.title}>Delete Student?</h3>
        <p className={styles.message}>
          You are about to permanently delete{" "}
          <strong>{student?.name}</strong>. This action cannot be undone.
        </p>
        <div className={styles.footer}>
          <button className={styles.cancelBtn} onClick={onClose} id="confirm-cancel-btn">
            <X size={14} /> Cancel
          </button>
          <button className={styles.deleteBtn} onClick={() => { onConfirm(); onClose(); }} id="confirm-delete-btn">
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  );
}
