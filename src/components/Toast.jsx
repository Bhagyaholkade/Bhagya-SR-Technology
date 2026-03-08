import { useEffect, useState } from "react";
import { CheckCircle2, XCircle, X } from "lucide-react";
import styles from "./Toast.module.css";

export default function Toast({ message, type = "success", onClose }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => { setVisible(false); setTimeout(onClose, 300); }, 3200);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className={`${styles.toast} ${styles[type]} ${!visible ? styles.hiding : ""}`}>
      <div className={styles.iconWrap}>
        {type === "success" ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
      </div>
      <span className={styles.msg}>{message}</span>
      <button className={styles.closeBtn} onClick={() => { setVisible(false); setTimeout(onClose, 300); }}>
        <X size={14} />
      </button>
    </div>
  );
}
