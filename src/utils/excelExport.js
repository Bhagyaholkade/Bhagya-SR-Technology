import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export function exportToExcel(students, filename = "students_data") {
  const data = students.map((s, i) => ({
    "#": i + 1,
    "Full Name": s.name,
    "Email Address": s.email,
    "Age": s.age,
    "Course": s.course,
  }));

  const ws = XLSX.utils.json_to_sheet(data);

  // Column widths
  ws["!cols"] = [
    { wch: 5 },
    { wch: 22 },
    { wch: 30 },
    { wch: 8 },
    { wch: 22 },
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Students");

  const buf = XLSX.write(wb, { bookType: "xlsx", type: "array" });
  saveAs(
    new Blob([buf], { type: "application/octet-stream" }),
    `${filename}_${new Date().toISOString().slice(0, 10)}.xlsx`
  );
}
