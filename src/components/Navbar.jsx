import { GraduationCap, Users, Download, Cpu } from "lucide-react";
import styles from "./Navbar.module.css";

export default function Navbar({ studentCount, onExport }) {
  return (
    <nav className={styles.navbar}>
      {/* Brand */}
      <div className={styles.brand}>
        <div className={styles.logoWrap}>
          <Cpu size={22} />
        </div>
        <div>
          <span className={styles.logoText}>SR Technology <span className={styles.logoOwner}>(Bhagya)</span></span>
          <span className={styles.logoSub}>Student Management Portal</span>
        </div>
      </div>

      {/* Center pill */}
      <div className={styles.center}>
        <div className={styles.statPill}>
          <Users size={13} />
          <span>{studentCount} Students Enrolled</span>
          <span className={styles.savedDot} title="Data saved to device" />
        </div>
      </div>

      {/* Actions */}
      <div className={styles.actions}>
        <button className={styles.exportBtn} onClick={onExport} id="navbar-export-btn">
          <Download size={15} />
          <span>Export Excel</span>
        </button>
      </div>
    </nav>
  );
}
