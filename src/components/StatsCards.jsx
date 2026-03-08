import { Users, BookOpen, TrendingUp, GraduationCap } from "lucide-react";
import styles from "./StatsCards.module.css";

export default function StatsCards({ students }) {
  const avgAge = students.length
    ? (students.reduce((a, s) => a + s.age, 0) / students.length).toFixed(1)
    : 0;
  const courses = new Set(students.map(s => s.course)).size;
  const newest = students[students.length - 1]?.name?.split(" ")[0] ?? "—";

  const cards = [
    {
      icon: Users,
      label: "Total Students",
      value: students.length,
      color: "#6366f1",
      trend: "+2 this week",
    },
    {
      icon: BookOpen,
      label: "Courses Offered",
      value: courses,
      color: "#06b6d4",
      trend: "Across all depts.",
    },
    {
      icon: TrendingUp,
      label: "Average Age",
      value: avgAge,
      color: "#10b981",
      trend: "Years old",
    },
    {
      icon: GraduationCap,
      label: "Latest Enrolled",
      value: newest,
      color: "#f59e0b",
      trend: "Most recent",
    },
  ];

  return (
    <div className={styles.grid}>
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <div key={c.label} className={styles.card} style={{ "--card-color": c.color }}>
            <div className={styles.iconBox}>
              <Icon size={20} />
            </div>
            <div className={styles.body}>
              <div className={styles.value}>{c.value}</div>
              <div className={styles.label}>{c.label}</div>
            </div>
            <div className={styles.trend}>{c.trend}</div>
            <div className={styles.glow} />
          </div>
        );
      })}
    </div>
  );
}
