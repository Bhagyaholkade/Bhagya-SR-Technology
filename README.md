<div align="center">

<img src="https://img.shields.io/badge/SR%20Technology-Student%20Portal-f97316?style=for-the-badge&logo=graduation-cap&logoColor=white" alt="SR Technology"/>

# 🎓 SR Technology — Student Management Portal
### *(Bhagya)*

**A modern, full-featured student management dashboard built with React.**  
Add, edit, delete and export student records — all changes persist automatically across sessions.

<br/>

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![CSS Modules](https://img.shields.io/badge/CSS-Modules-f97316?style=flat-square&logo=css3&logoColor=white)](https://github.com/css-modules/css-modules)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)
[![Made with ❤️](https://img.shields.io/badge/Made%20with-%E2%9D%A4%EF%B8%8F-f43f5e?style=flat-square)](https://github.com/Bhagyaholkade)

<br/>

![Preview](https://img.shields.io/badge/Status-Live%20%26%20Running-22c55e?style=for-the-badge)

</div>

---

## ✨ Features

| Feature | Description |
|---|---|
| 📦 **Persistent Data** | All student records are saved to `localStorage` and survive page refreshes |
| ⚡ **Real-time Updates** | UI updates instantly on add, edit, or delete — no page reload needed |
| 📊 **Excel Export** | Download all student records as a formatted `.xlsx` spreadsheet in one click |
| 🔍 **Live Search** | Filter students by name, email, or course in real time |
| 📋 **Sortable Table** | Click any column header to sort ascending or descending |
| 📃 **Pagination** | Navigate through records with a clean, intuitive pagination system |
| ✅ **Form Validation** | Smart error messages on all add/edit fields, with course dropdown to prevent invalid entries |
| 🎨 **Orange Theme** | Custom warm orange design system with `SR TECHNOLOGY` background watermark |
| 📱 **Responsive** | Fully responsive layout that works on desktop, tablet, and mobile |

---

## 🖥️ Tech Stack

```
Frontend   →  React 18 + Vite 5
Styling    →  CSS Modules + Custom Design System (Inter font)
State      →  React Hooks (useState, useCallback, useRef)
Storage    →  Browser localStorage (auto-persist)
Export     →  xlsx / SheetJS library
Icons      →  Lucide React
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Bhagyaholkade/Bhagya-SR-Technology.git

# 2. Navigate into the project
cd Bhagya-SR-Technology

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Then open **http://localhost:5173** in your browser. 🎉

### Build for Production

```bash
npm run build
```

The output will be in the `dist/` folder, ready to deploy on Vercel, Netlify, or any static host.

---

## 📁 Project Structure

```
Bhagya/
├── public/
├── src/
│   ├── components/
│   │   ├── ConfirmDialog.jsx       # Delete confirmation popup
│   │   ├── Navbar.jsx              # Top navigation bar
│   │   ├── Navbar.module.css
│   │   ├── StatsCards.jsx          # Dashboard metric cards
│   │   ├── StatsCards.module.css
│   │   ├── StudentModal.jsx        # Add / Edit student form modal
│   │   ├── StudentModal.module.css
│   │   ├── StudentsTable.jsx       # Main students data table
│   │   ├── StudentsTable.module.css
│   │   └── Toast.jsx               # Notification toasts
│   ├── hooks/
│   │   └── useStudents.js          # Custom hook — CRUD + localStorage
│   ├── utils/
│   │   └── excelExport.js          # Excel export utility
│   ├── App.jsx                     # Root component
│   ├── App.css                     # Hero, footer, badge styles
│   └── index.css                   # Global design tokens & theme
├── index.html
├── package.json
└── vite.config.js
```

---

## 🎨 Design Highlights

- **Orange Accent Theme** — Warm, energetic color palette using `#f97316` (Orange 500) as primary
- **SR TECHNOLOGY Watermark** — Large outlined background text that brands the entire dashboard
- **Inter Font** — Clean, modern, and highly legible typeface used by top SaaS companies
- **Glassmorphism Navbar** — Frosted glass sticky navbar with subtle backdrop blur
- **Micro-animations** — Smooth hover transitions, row load animations, and modal slide-in effects
- **Color-coded Course Badges** — Each course renders with a unique chip color for quick scanning

---

## 📸 Screenshots

> Dashboard · Stats Cards · Add Student Modal

```
┌────────────────────────────────────────────────────────────┐
│  🔶 SR Technology (Bhagya)           10 Students  Export  │
├────────────────────────────────────────────────────────────┤
│                                                            │
│         Manage Students with Precision                     │
│                                                            │
│  [Total: 10]  [Courses: 8]  [Avg Age: 20.8]  [Latest: B]  │
│                                                            │
│  🔍 Search...                          [+ Add Student]     │
│  ─────────────────────────────────────────────────────     │
│   # │ Student      │ Email           │ Age │ Course        │
│   1 │ Aarav Sharma │ aarav@edu.in    │ 21  │ Computer Sci  │
│   2 │ Anjali Singh │ anjali@edu.in   │ 18  │ Chemistry     │
│   ...                                                      │
└────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local development server |
| `npm run build` | Build production bundle |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint for code quality |

---

## 👩‍💻 Author

<div align="center">

**Bhagya Holkade**  
Student @ SR Technology

[![GitHub](https://img.shields.io/badge/GitHub-Bhagyaholkade-181717?style=flat-square&logo=github)](https://github.com/Bhagyaholkade)

</div>

---

## 📄 License

This project is licensed under the **MIT License** — feel free to use, modify, and share it.

---

<div align="center">

Made with 🧡 by **Bhagya** · SR Technology Student Portal

</div>
