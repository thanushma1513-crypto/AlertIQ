import React, { useMemo, useState } from "react";
import {
  Activity, AlertTriangle, Award, Bell, BookOpen, CalendarDays, Check,
  ChevronDown, CircleHelp, Clock3, GraduationCap, LayoutDashboard, LogOut,
  Menu, Plus, Search, Settings, ShieldCheck, Sparkles, Users, UserRound,
  X, TrendingUp, FileText, Pencil, Trash2, UploadCloud, Building2
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar
} from "recharts";

const initialStudents = [
  { id: "CS2301", name: "Aarav Kumar", branch: "Cyber Security", year: "3rd Year", section: "A", mentor: "Dr. Meera", overall: 72, attended: 72, conducted: 100 },
  { id: "CS2302", name: "Diya Reddy", branch: "Cyber Security", year: "3rd Year", section: "A", mentor: "Dr. Meera", overall: 88, attended: 88, conducted: 100 },
  { id: "CS2303", name: "Rahul Varma", branch: "Cyber Security", year: "3rd Year", section: "A", mentor: "Dr. Meera", overall: 79, attended: 79, conducted: 100 },
  { id: "CS2304", name: "Ananya Sri", branch: "Cyber Security", year: "3rd Year", section: "A", mentor: "Prof. Kiran", overall: 65, attended: 65, conducted: 100 },
  { id: "CS2305", name: "Vikram Teja", branch: "Cyber Security", year: "3rd Year", section: "B", mentor: "Prof. Kiran", overall: 93, attended: 93, conducted: 100 },
  { id: "CS2501", name: "Sana Ali", branch: "Cyber Security", year: "1st Year", section: "A", mentor: "Dr. Meera", overall: 86, attended: 86, conducted: 100 },
  { id: "CS2502", name: "Arjun Das", branch: "Cyber Security", year: "1st Year", section: "B", mentor: "Prof. Kiran", overall: 71, attended: 71, conducted: 100 },
  { id: "CS2401", name: "Nisha Rao", branch: "Cyber Security", year: "2nd Year", section: "A", mentor: "Dr. Meera", overall: 82, attended: 82, conducted: 100 },
  { id: "CS2402", name: "Karthik Dev", branch: "Cyber Security", year: "2nd Year", section: "B", mentor: "Prof. Kiran", overall: 68, attended: 68, conducted: 100 },
  { id: "CS2201", name: "Maya Joseph", branch: "Cyber Security", year: "4th Year", section: "A", mentor: "Dr. Meera", overall: 91, attended: 91, conducted: 100 },
  { id: "CS2202", name: "Rohan Iyer", branch: "Cyber Security", year: "4th Year", section: "B", mentor: "Prof. Kiran", overall: 76, attended: 76, conducted: 100 }
];

const initialSubjects = [
  { name: "Network Security", code: "CS301", faculty: "Prof. Kiran", attended: 18, conducted: 22, midMark: 26, midOutOf: 30 },
  { name: "Cryptography", code: "CS302", faculty: "Dr. Meera", attended: 16, conducted: 20, midMark: 24, midOutOf: 30 },
  { name: "Cloud Computing", code: "CS303", faculty: "Mr. Arjun", attended: 14, conducted: 20, midMark: 21, midOutOf: 30 },
  { name: "Digital Forensics", code: "CS304", faculty: "Prof. Kiran", attended: 12, conducted: 18, midMark: 25, midOutOf: 30 },
  { name: "Professional Elective", code: "CS305", faculty: "Dr. Meera", attended: 12, conducted: 20, midMark: 22, midOutOf: 30 }
];

const initialTimetable = [
  { day: "Monday", time: "09:00 – 10:00", subject: "Network Security", faculty: "Prof. Kiran", room: "Lab 2" },
  { day: "Monday", time: "10:00 – 11:00", subject: "Cryptography", faculty: "Dr. Meera", room: "Room 204" },
  { day: "Monday", time: "11:15 – 12:15", subject: "Cloud Computing", faculty: "Mr. Arjun", room: "Room 204" },
  { day: "Tuesday", time: "09:00 – 10:00", subject: "Digital Forensics", faculty: "Prof. Kiran", room: "Lab 1" },
  { day: "Tuesday", time: "10:00 – 11:00", subject: "Network Security", faculty: "Prof. Kiran", room: "Room 204" },
  { day: "Wednesday", time: "09:00 – 10:00", subject: "Cryptography", faculty: "Dr. Meera", room: "Room 204" },
  { day: "Wednesday", time: "10:15 – 11:15", subject: "Network Security", faculty: "Prof. Kiran", room: "Lab 2" },
  { day: "Wednesday", time: "11:30 – 12:30", subject: "Digital Forensics", faculty: "Prof. Kiran", room: "Lab 1" },
  { day: "Wednesday", time: "13:30 – 14:30", subject: "Cloud Computing", faculty: "Mr. Arjun", room: "Room 204" },
  { day: "Thursday", time: "10:00 – 11:00", subject: "Cloud Computing", faculty: "Mr. Arjun", room: "Room 204" },
  { day: "Friday", time: "11:15 – 12:15", subject: "Digital Forensics", faculty: "Prof. Kiran", room: "Lab 1" },
  { day: "Thursday", time: "09:00 – 10:00", subject: "Security Operations", faculty: "Prof. Kiran", room: "Lab 2", branch: "Cyber Security", year: "4th Year" },
  { day: "Tuesday", time: "13:30 – 14:30", subject: "Secure Programming", faculty: "Prof. Kiran", room: "Room 305", branch: "Computer Science", year: "2nd Year" },
  { day: "Friday", time: "10:00 – 11:00", subject: "Network Defense", faculty: "Prof. Kiran", room: "Lab 2", branch: "Computer Science", year: "4th Year" }
];

const facultyAssignments = [
  { branch: "Cyber Security", year: "3rd Year", name: "Network Security", code: "CS301", faculty: "Prof. Kiran", attended: 18, conducted: 22, midMark: 26, midOutOf: 30 },
  { branch: "Cyber Security", year: "3rd Year", name: "Digital Forensics", code: "CS304", faculty: "Prof. Kiran", attended: 12, conducted: 18, midMark: 25, midOutOf: 30 },
  { branch: "Cyber Security", year: "4th Year", name: "Security Operations", code: "CS401", faculty: "Prof. Kiran", attended: 16, conducted: 20, midMark: 24, midOutOf: 30 },
  { branch: "Computer Science", year: "2nd Year", name: "Secure Programming", code: "CS220", faculty: "Prof. Kiran", attended: 18, conducted: 20, midMark: 27, midOutOf: 30 },
  { branch: "Computer Science", year: "4th Year", name: "Network Defense", code: "CS440", faculty: "Prof. Kiran", attended: 15, conducted: 20, midMark: 24, midOutOf: 30 }
];
const hodSubjectsByYear = {
  "1st Year": [{name:"Cyber Safety",code:"CS101",attended:18,conducted:20,midMark:24,midOutOf:30},{name:"Python Foundations",code:"CS102",attended:16,conducted:20,midMark:22,midOutOf:30},{name:"Digital Systems",code:"CS103",attended:19,conducted:22,midMark:25,midOutOf:30}],
  "2nd Year": [{name:"Secure Programming",code:"CS201",attended:18,conducted:21,midMark:25,midOutOf:30},{name:"Network Fundamentals",code:"CS202",attended:17,conducted:20,midMark:23,midOutOf:30},{name:"Operating Systems",code:"CS203",attended:16,conducted:20,midMark:21,midOutOf:30}],
  "4th Year": [{name:"Security Operations",code:"CS401",attended:18,conducted:20,midMark:26,midOutOf:30},{name:"Cloud Defense",code:"CS402",attended:16,conducted:20,midMark:23,midOutOf:30},{name:"Incident Response",code:"CS403",attended:19,conducted:22,midMark:27,midOutOf:30}]
};

const coursesByBranch = {
  "Cyber Security": [
    ["Network Security Fundamentals", "Cisco Networking Academy", "Beginner", "8 weeks"],
    ["Introduction to Cybersecurity", "Cisco Networking Academy", "Beginner", "6 weeks"],
    ["Python for Everybody", "University of Michigan", "Beginner", "8 weeks"],
    ["Digital Forensics Essentials", "Industry learning pathway", "Intermediate", "5 weeks"]
  ],
  "Computer Science": [
    ["Python Programming", "University of Michigan", "Beginner", "8 weeks"],
    ["Data Structures and Algorithms", "University learning pathway", "Intermediate", "10 weeks"],
    ["Web Development Basics", "Meta learning pathway", "Beginner", "6 weeks"]
  ],
  "IoT": [
    ["Introduction to IoT", "Cisco Networking Academy", "Beginner", "6 weeks"],
    ["Embedded Systems Basics", "University learning pathway", "Intermediate", "8 weeks"],
    ["Python for IoT", "Industry learning pathway", "Beginner", "5 weeks"]
  ],
  "AIML": [
    ["AI Fundamentals", "Microsoft Learn", "Beginner", "6 weeks"],
    ["Machine Learning Basics", "University learning pathway", "Intermediate", "8 weeks"],
    ["Python for Data Science", "IBM learning pathway", "Beginner", "6 weeks"]
  ],
  "ECE": [
    ["Digital Electronics", "University learning pathway", "Beginner", "6 weeks"],
    ["Introduction to Embedded Systems", "Industry learning pathway", "Intermediate", "8 weeks"]
  ],
  "Mechanical": [
    ["CAD Fundamentals", "Autodesk learning pathway", "Beginner", "6 weeks"],
    ["Engineering Design Basics", "University learning pathway", "Beginner", "5 weeks"]
  ],
  "Civil": [
    ["Construction Management Basics", "Industry learning pathway", "Beginner", "6 weeks"],
    ["AutoCAD Essentials", "Autodesk learning pathway", "Beginner", "6 weeks"]
  ]
};

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "attendance", label: "Attendance Analysis", icon: Activity },
  { id: "midmarks", label: "Mid Marks", icon: FileText },
  { id: "alerts", label: "Smart Alerts", icon: Bell },
  { id: "courses", label: "Recommended Courses", icon: BookOpen },
  { id: "timetable", label: "Class Timetable", icon: CalendarDays },
  { id: "certifications", label: "Certifications", icon: Award },
  { id: "people", label: "People & Mentoring", icon: Users }
];

const roleNames = {
  student: "Student",
  faculty: "Faculty",
  mentor: "Mentor",
  hod: "HOD"
};

const sampleCertificates = [
  { id: "sample-cisco", studentId: "CS2301", title: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", date: "2026-10-15", status: "Verified", sample: true },
  { id: "sample-python", studentId: "CS2301", title: "Python Essentials 1", issuer: "Cisco Networking Academy", date: "2026-11-02", status: "Verified", sample: true },
  { id: "sample-workshop", studentId: "CS2301", title: "Digital Forensics Workshop", issuer: "AlertIQ Student Demo", date: "2026-11-21", status: "Pending review", sample: true },
  { id: "sample-netsec", studentId: "CS2302", title: "Network Security Basics", issuer: "Cisco Networking Academy", date: "2026-09-14", status: "Verified", sample: true },
  { id: "sample-cs-sec", studentId: "CS2302", title: "Cybersecurity Essentials", issuer: "Cisco Networking Academy", date: "2026-10-08", status: "Verified", sample: true },
  { id: "sample-rahul", studentId: "CS2303", title: "Python for Security", issuer: "AlertIQ Student Demo", date: "2026-11-10", status: "Pending review", sample: true },
  { id: "sample-vikram-a", studentId: "CS2305", title: "Ethical Hacking Foundations", issuer: "Cisco Networking Academy", date: "2026-08-12", status: "Verified", sample: true },
  { id: "sample-vikram-b", studentId: "CS2305", title: "Incident Response Workshop", issuer: "AlertIQ Student Demo", date: "2026-09-20", status: "Verified", sample: true },
  { id: "sample-vikram-c", studentId: "CS2305", title: "Linux Essentials", issuer: "Cisco Networking Academy", date: "2026-10-16", status: "Verified", sample: true },
  { id: "sample-vikram-d", studentId: "CS2305", title: "Threat Intelligence", issuer: "AlertIQ Student Demo", date: "2026-11-24", status: "Pending review", sample: true },
  { id: "sample-year1", studentId: "CS2501", title: "Cyber Safety Fundamentals", issuer: "AlertIQ Student Demo", date: "2026-11-04", status: "Verified", sample: true },
  { id: "sample-year2", studentId: "CS2401", title: "Secure Coding Basics", issuer: "Cisco Networking Academy", date: "2026-10-22", status: "Verified", sample: true },
  { id: "sample-year4", studentId: "CS2201", title: "Cloud Security Practitioner", issuer: "AlertIQ Student Demo", date: "2026-11-17", status: "Verified", sample: true }
];

function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }
function recovery(attended, conducted, target) {
  if (attended / conducted >= target / 100) return 0;
  return Math.max(0, Math.ceil((target * conducted / 100 - attended) / (1 - target / 100)));
}
function statusFor(value, threshold) {
  if (value >= threshold + 10) return "safe";
  if (value >= threshold) return "warning";
  return "critical";
}
function Status({ value, threshold = 75 }) {
  const s = statusFor(value, threshold);
  return <span className={`status ${s}`}>{s === "safe" ? "Safe" : s === "warning" ? "Warning" : "Shortage"}</span>;
}
function Metric({ label, value, note, icon: Icon, tone = "blue" }) {
  return <div className="metric-card">
    <div className={`metric-icon ${tone}`}><Icon size={19}/></div>
    <div className="metric-label">{label}</div>
    <div className="metric-value">{value}</div>
    <div className="metric-note">{note}</div>
  </div>;
}
function SectionTitle({ eyebrow, title, description, action }) {
  return <div className="section-heading">
    <div><div className="eyebrow">{eyebrow}</div><h2>{title}</h2>{description && <p>{description}</p>}</div>
    {action}
  </div>;
}
function Modal({ title, onClose, children }) {
  return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal" onMouseDown={e => e.stopPropagation()}>
    <div className="modal-head"><h3>{title}</h3><button className="icon-button" onClick={onClose}><X size={18}/></button></div>
    {children}
  </div></div>;
}

export default function App() {
  const [role, setRole] = useState("student");
  const [signedIn, setSignedIn] = useState(false);
  const [page, setPage] = useState("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [students, setStudents] = useState(initialStudents);
  const [subjects, setSubjects] = useState(initialSubjects);
  const [facultyRecords, setFacultyRecords] = useState(facultyAssignments);
  const [timetable, setTimetable] = useState(() => [
    ...initialTimetable.map(t => ({ ...t, branch: t.branch || "Cyber Security", year: t.year || "3rd Year" })),
    {day:"Monday",time:"09:00 – 10:00",subject:"Cyber Safety",faculty:"Dr. Meera",room:"Room 101",branch:"Cyber Security",year:"1st Year"},
    {day:"Tuesday",time:"10:15 – 11:15",subject:"Python Foundations",faculty:"Prof. Kiran",room:"Lab 1",branch:"Cyber Security",year:"1st Year"},
    {day:"Wednesday",time:"11:30 – 12:30",subject:"Digital Systems",faculty:"Mr. Arjun",room:"Room 102",branch:"Cyber Security",year:"1st Year"},
    {day:"Thursday",time:"09:00 – 10:00",subject:"Cyber Safety",faculty:"Dr. Meera",room:"Room 101",branch:"Cyber Security",year:"1st Year"},
    {day:"Monday",time:"10:15 – 11:15",subject:"Secure Programming",faculty:"Prof. Kiran",room:"Lab 2",branch:"Cyber Security",year:"2nd Year"},
    {day:"Tuesday",time:"11:30 – 12:30",subject:"Network Fundamentals",faculty:"Dr. Meera",room:"Room 204",branch:"Cyber Security",year:"2nd Year"},
    {day:"Wednesday",time:"09:00 – 10:00",subject:"Operating Systems",faculty:"Mr. Arjun",room:"Room 205",branch:"Cyber Security",year:"2nd Year"},
    {day:"Friday",time:"10:15 – 11:15",subject:"Secure Programming",faculty:"Prof. Kiran",room:"Lab 2",branch:"Cyber Security",year:"2nd Year"}
  ]);
  const [threshold, setThreshold] = useState(75);
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Attendance warning", text: "Your Cloud Computing attendance is below the target.", time: "10 minutes ago", unread: true },
    { id: 2, title: "Timetable updated", text: "Your Tuesday timetable has been updated.", time: "Yesterday", unread: true },
    { id: 3, title: "New course recommendation", text: "A cybersecurity course has been recommended for you.", time: "2 days ago", unread: false }
  ]);
  const [certificates, setCertificates] = useState(sampleCertificates);
  const [modal, setModal] = useState(null);
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");
  const [studentBranch, setStudentBranch] = useState("Cyber Security");
  const [studentYear, setStudentYear] = useState("3rd Year");
  const [studentName, setStudentName] = useState("Aarav Kumar");
  const [studentId, setStudentId] = useState("CS2301");
  const [selectedDay, setSelectedDay] = useState("Wednesday");
  const [facultyBranch, setFacultyBranch] = useState("Cyber Security");
  const [facultyYear, setFacultyYear] = useState("3rd Year");
  const [facultyName] = useState("Prof. Kiran");
  const [hodYear, setHodYear] = useState("3rd Year");
  const [hodSelectedMarkStudent, setHodSelectedMarkStudent] = useState("CS2301");
  const [hodTimetableYear, setHodTimetableYear] = useState("3rd Year");

  const me = students.find(s => s.id === studentId) || students[0];
  const overall = Math.round(subjects.reduce((sum, s) => sum + s.attended, 0) / subjects.reduce((sum, s) => sum + s.conducted, 0) * 100);
  const riskCount = students.filter(s => s.overall < threshold).length;
  const showToast = (message) => { setToast(message); setTimeout(() => setToast(""), 2600); };
  const addNotification = (title, text) => setNotifications(n => [{ id: Date.now(), title, text, time: "Just now", unread: true }, ...n]);

  const chartData = [
    { month: "Aug", attendance: 84 }, { month: "Sep", attendance: 81 },
    { month: "Oct", attendance: 86 }, { month: "Nov", attendance: 78 },
    { month: "Dec", attendance: 82 }, { month: "Jan", attendance: overall }
  ];

  const filteredStudents = students.filter(s => `${s.name} ${s.id} ${s.branch}`.toLowerCase().includes(search.toLowerCase()));
  const courses = coursesByBranch[studentBranch] || coursesByBranch["Cyber Security"];
  const roleLabel = roleNames[role];
  const pageTitle = navItems.find(n => n.id === page)?.label || "Dashboard";

  function updateSubject(index, attended, conducted) {
    const next = [...subjects];
    next[index] = { ...next[index], attended: Number(attended), conducted: Number(conducted) };
    setSubjects(next);
    showToast("Attendance updated in this demo.");
  }
  function saveLiveSession(subjectCode, attendance) {
    setSubjects(old => old.map(s => s.code === subjectCode ? {
      ...s,
      conducted: s.conducted + 1,
      attended: s.attended + (attendance[studentId] ? 1 : 0)
    } : s));
    setStudents(old => old.map(s => {
      const attended = s.attended + (attendance[s.id] ? 1 : 0);
      const conducted = s.conducted + 1;
      return { ...s, attended, conducted, overall: pct(attended, conducted) };
    }));
    addNotification("Live attendance posted", `${students.filter(s => attendance[s.id]).length} present in ${subjects.find(s => s.code === subjectCode)?.name}.`);
    setModal(null);
    showToast("Live class attendance posted in this demo.");
  }
  function saveMidMark(code, mark) {
    const selected = facultyRecords.find(s => s.code === code);
    setFacultyRecords(old => old.map(s => s.code === code ? { ...s, midMark: Number(mark) } : s));
    setSubjects(old => old.map(s => s.code === code ? { ...s, midMark: Number(mark) } : s));
    addNotification("Mid marks updated", `${selected?.name || code} marks were updated by faculty.`);
    setModal(null);
    showToast("Mid marks posted in this demo.");
  }
  function saveTimetable(entry, editingIndex) {
    if (!entry.day || !entry.time || !entry.subject || !entry.faculty || !entry.room) return showToast("Please complete every timetable field.");
    setTimetable(old => editingIndex == null ? [...old, entry] : old.map((x, i) => i === editingIndex ? entry : x));
    addNotification("Timetable updated", `${entry.day}: ${entry.subject} schedule has been changed.`);
    setModal(null);
    showToast("Timetable saved in this demo.");
  }
  function addCertificate(file, title, issuer, date) {
    if (!file || !title) return showToast("Choose a file and enter a certificate title.");
    const url = URL.createObjectURL(file);
    setCertificates(old => [...old, { id: Date.now(), studentId, title, issuer, date, fileName: file.name, url, status: "Pending review" }]);
    setModal(null);
    showToast("Certificate added for this session.");
  }

  const Header = () => <header className="topbar">
    <button className="icon-button mobile-menu" onClick={() => setMobileOpen(!mobileOpen)}><Menu size={20}/></button>
    <div className="breadcrumb">Workspace <span>/</span> {pageTitle}</div>
    <div className="top-actions">
      <button className="icon-button notification-button" onClick={() => setPage("alerts")} aria-label="Notifications"><Bell size={19}/>{notifications.some(n => n.unread) && <i/>}</button>
      <div className="profile-chip"><div className="avatar">{role === "student" ? "AK" : role === "faculty" ? "PK" : role === "mentor" ? "MM" : "HD"}</div><div><strong>{role === "student" ? studentName : role === "faculty" ? "Prof. Kiran" : role === "mentor" ? "Dr. Meera" : "HOD Account"}</strong><small>{roleLabel}</small></div></div><button className="logout-button" onClick={()=>setSignedIn(false)}><LogOut size={15}/> Log out</button>
    </div>
  </header>;

  const Sidebar = () => <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
    <div className="brand"><img className="brand-logo" src={`${import.meta.env.BASE_URL}alertiq-logo.svg`} alt="AlertIQ — Stay Informed. Stay Ahead." /></div>
    <div className="workspace-label">WORKSPACE</div>
    <nav>
      {navItems.filter(item => (item.id !== "people" || role !== "student") && !(["faculty", "hod"].includes(role) && ["courses", "certifications", "people"].includes(item.id))).map(item => {
        const Icon = item.icon;
        return <button key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => { setPage(item.id); setMobileOpen(false); }}>
          <Icon size={18}/><span>{item.label}</span>{item.id === "alerts" && <b>{notifications.filter(n => n.unread).length}</b>}
        </button>;
      })}
    </nav>
    <div className="sidebar-bottom">
      <div className="help-card"><div className="help-icon"><Sparkles size={17}/></div><strong>Need a hand?</strong><p>Explore your academic insights and stay on track.</p><button onClick={() => showToast("Help centre is a demo feature.")}>Visit help centre <span>→</span></button></div>
      <button className="nav-item" onClick={() => showToast("Settings will be available after Firebase integration.")}><Settings size={18}/>Settings</button>
      <div className="sidebar-foot"><div className="mini-avatar">IQ</div><div><strong>AlertIQ Platform</strong><small>Frontend demo · v1.0</small></div></div>
    </div>
  </aside>;

  const Dashboard = () => {
    if (role === "student") return <StudentDashboard/>;
    if (role === "faculty") return <FacultyDashboard/>;
    if (role === "mentor") return <MentorDashboard/>;
    return <HodDashboard/>;
  };

  function StudentDashboard() {
    const data = [
      { label: "Network Security", value: 82 }, { label: "Cryptography", value: 80 },
      { label: "Cloud Computing", value: 70 }, { label: "Digital Forensics", value: 67 },
      { label: "Professional Elective", value: 60 }
    ];
    return <>
      <div className="welcome-row"><div><div className="eyebrow">WEDNESDAY, 23 DECEMBER 2026 · 3RD YEAR CYBER SECURITY</div><h1>Good morning, {studentName.split(" ")[0]} <span>✦</span></h1><p>Today's timetable, course attendance and alerts at a glance.</p></div><button className="primary-button" onClick={() => setPage("attendance")}><Activity size={16}/> View attendance</button></div>
      <div className="metric-grid">
        <Metric label="Overall attendance" value={`${overall}%`} note="Current semester" icon={Activity} tone="blue"/>
        <Metric label="Classes attended" value={subjects.reduce((a,s)=>a+s.attended,0)} note={`${subjects.reduce((a,s)=>a+s.conducted,0)} classes conducted`} icon={Check} tone="green"/>
        <Metric label="Classes missed" value={subjects.reduce((a,s)=>a+s.conducted-s.attended,0)} note="Across all subjects" icon={CalendarDays} tone="orange"/>
        <Metric label="Active alerts" value={subjects.filter(s=>pct(s.attended,s.conducted)<threshold).length} note="Need your attention" icon={Bell} tone="red"/>
      </div>
      <div className="dashboard-grid">
        <div className="panel chart-panel"><div className="panel-head"><div><h3>Attendance overview</h3><p>Your semester attendance trend</p></div><span className="soft-pill"><TrendingUp size={14}/> Semester</span></div>
          <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData}><defs><linearGradient id="attendanceFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3986ff" stopOpacity={0.28}/><stop offset="95%" stopColor="#3986ff" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#24334a" strokeDasharray="3 3" vertical={false}/><XAxis dataKey="month" stroke="#8190a7" tickLine={false} axisLine={false}/><YAxis domain={[0,100]} stroke="#8190a7" tickLine={false} axisLine={false} tickFormatter={v=>`${v}%`}/><Tooltip contentStyle={{background:"#111d30",border:"1px solid #293b56",borderRadius:12,color:"#fff"}}/><Area type="monotone" dataKey="attendance" stroke="#4b91ff" strokeWidth={3} fill="url(#attendanceFill)"/></AreaChart></ResponsiveContainer></div>
        </div>
        <div className="panel insight-panel"><div className="panel-head"><div><h3>Attendance insight</h3><p>Your current standing</p></div><Sparkles size={18} color="#65a8ff"/></div>
          <div className="attendance-ring" style={{"--value":`${overall*3.6}deg`}}><div><strong>{overall}%</strong><small>Overall</small></div></div>
          <div className="ring-caption"><Status value={overall} threshold={threshold}/><span>Required: {threshold}%</span></div>
          <div className="insight-note"><ShieldCheck size={17}/><span>{overall >= threshold ? "You are currently meeting the attendance requirement." : "Some subjects need attention. Check your recovery plan."}</span></div>
        </div>
      </div>
      <div className="lower-grid">
        <div className="panel"><div className="panel-head"><div><h3>Subject-wise attendance</h3><p>Quick look at your subjects</p></div><button className="text-button" onClick={()=>setPage("attendance")}>View all →</button></div>
          <div className="subject-list">{subjects.slice(0,4).map(s=><div className="subject-row" key={s.code}><div className="subject-dot">{s.name.slice(0,1)}</div><div className="subject-info"><strong>{s.name}</strong><small>{s.code} · {s.attended}/{s.conducted} classes</small></div><div className="subject-progress"><div className="progress-track"><div style={{width:`${pct(s.attended,s.conducted)}%`}} className={statusFor(pct(s.attended,s.conducted),threshold)}/></div><strong>{pct(s.attended,s.conducted)}%</strong></div></div>)}</div>
        </div>
        <div className="panel"><div className="panel-head"><div><h3>Today's schedule</h3><p>Your next classes</p></div><button className="text-button" onClick={()=>setPage("timetable")}>Full timetable →</button></div>
          <div className="schedule-list">{timetable.filter(t=>t.day===selectedDay).slice(0,4).map((t,i)=><div className="schedule-item" key={i}><div className="time-box">{t.time.split("–")[0].trim()}</div><div><strong>{t.subject}</strong><small>{t.faculty} · {t.room}</small></div></div>)}</div>
        </div>
      </div>
    </>;
  }

  function FacultyDashboard() {
    return <>
      <div className="welcome-row"><div><div className="eyebrow">FACULTY WORKSPACE · DEMO LOGIN</div><h1>Welcome back, Professor</h1><p>Post attendance for a live class session and publish mid marks.</p></div><div className="welcome-actions"><button className="outline-button" onClick={()=>setPage("midmarks")}><FileText size={16}/> Post mid marks</button><button className="primary-button" onClick={()=>setModal({type:"live-session"})}><Activity size={16}/> Start live session</button></div></div>
      <div className="metric-grid">
        <Metric label="Assigned students" value="48" note="Across your classes" icon={Users}/>
        <Metric label="Average attendance" value={`${overall}%`} note="Your assigned subjects" icon={Activity} tone="green"/>
        <Metric label="Students at risk" value={riskCount} note="Below required threshold" icon={AlertTriangle} tone="red"/>
        <Metric label="Subjects handled" value="3" note="Current semester" icon={BookOpen} tone="purple"/>
      </div>
      <div className="dashboard-grid"><div className="panel chart-panel"><div className="panel-head"><div><h3>Class attendance trend</h3><p>Semester overview</p></div></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><BarChart data={chartData}><CartesianGrid stroke="#24334a" strokeDasharray="3 3" vertical={false}/><XAxis dataKey="month" stroke="#8190a7" tickLine={false} axisLine={false}/><YAxis domain={[0,100]} stroke="#8190a7" tickLine={false} axisLine={false}/><Tooltip contentStyle={{background:"#111d30",border:"1px solid #293b56",borderRadius:12}}/><Bar dataKey="attendance" fill="#4b91ff" radius={[5,5,0,0]}/></BarChart></ResponsiveContainer></div></div>
        <div className="panel"><div className="panel-head"><div><h3>Quick actions</h3><p>Common faculty tasks</p></div></div><div className="quick-actions"><button onClick={()=>setModal({type:"live-session"})}><Activity/>Post live attendance <span>→</span></button><button onClick={()=>setPage("midmarks")}><FileText/>Publish mid marks <span>→</span></button><button onClick={()=>setPage("timetable")}><CalendarDays/>Edit timetable <span>→</span></button></div></div></div>
      <StudentTable title="Students requiring attention" list={students.filter(s=>s.overall<threshold)} />
    </>;
  }

  function MentorDashboard() {
    const assigned = students.filter(s=>s.mentor==="Dr. Meera");
    return <>
      <div className="welcome-row"><div><div className="eyebrow">MENTOR WORKSPACE</div><h1>Student mentoring</h1><p>Monitor your assigned students and support their academic progress.</p></div><button className="primary-button" onClick={()=>setPage("people")}><Users size={16}/> View mentees</button></div>
      <div className="metric-grid"><Metric label="Assigned mentees" value={assigned.length} note="Your mentor group" icon={Users}/><Metric label="Average attendance" value={`${Math.round(assigned.reduce((a,s)=>a+s.overall,0)/assigned.length)}%`} note="Assigned students" icon={Activity} tone="green"/><Metric label="Need follow-up" value={assigned.filter(s=>s.overall<threshold).length} note="Below attendance target" icon={AlertTriangle} tone="red"/><Metric label="Follow-ups logged" value="6" note="Demo activity" icon={FileText} tone="purple"/></div>
      <div className="panel"><div className="panel-head"><div><h3>Mentor overview</h3><p>Attendance status of your assigned students</p></div></div><StudentTable title="" list={assigned}/></div>
    </>;
  }

  function HodDashboard() {
    const branch = "Cyber Security";
    const branchStudents = students.filter(s => s.branch === branch && s.year === hodYear);
    const branchAverage = branchStudents.length ? Math.round(branchStudents.reduce((sum, s) => sum + s.overall, 0) / branchStudents.length) : 0;
    const atRisk = branchStudents.filter(s => s.overall < threshold).length;
    const yearSubjects = hodYear === "3rd Year" ? subjects : hodSubjectsByYear[hodYear];
    const getSubjectRecord = (student, subject, index) => {
      const shift = ((student.id.charCodeAt(student.id.length - 1) + index) % 9) - 4;
      const attendance = Math.max(0, Math.min(100, pct(subject.attended, subject.conducted) + shift));
      const mark = Math.max(0, Math.min(subject.midOutOf, subject.midMark + shift));
      return { attendance, mark, outOf: subject.midOutOf };
    };
    const eligible = student => student.overall >= threshold && yearSubjects.every((subject, index) => getSubjectRecord(student, subject, index).mark >= 12);
    const studentCertificates = student => certificates.filter(c => c.studentId === student.id);
    return <>
      <div className="welcome-row"><div><div className="eyebrow">BRANCH HOD WORKSPACE · DEMO RECORDS</div><h1>{branch} department overview</h1><p>Review only Cyber Security students, organized by academic year.</p></div><span className="soft-pill"><ShieldCheck size={14}/> Branch access: {branch}</span></div>
      <div className="hod-scope panel"><div><label className="field-label">HOD branch access</label><strong>{branch}</strong><small>This HOD workspace is restricted to its assigned branch.</small></div><div><label className="field-label" htmlFor="hod-year">Academic year</label><select id="hod-year" value={hodYear} onChange={e=>setHodYear(e.target.value)}>{["1st Year","2nd Year","3rd Year","4th Year"].map(y=><option key={y}>{y}</option>)}</select></div></div>
      <div className="metric-grid"><Metric label="Students in selected year" value={branchStudents.length} note={`${branch} · ${hodYear}`} icon={Users}/><Metric label="Year average attendance" value={`${branchAverage}%`} note="Selected branch and year" icon={Activity} tone="green"/><Metric label="Below attendance threshold" value={atRisk} note={`Threshold: ${threshold}%`} icon={AlertTriangle} tone="red"/><Metric label="Eligible for semester exams" value={branchStudents.filter(eligible).length} note="Demo rule shown below" icon={GraduationCap} tone="purple"/></div>
      <div className="panel hod-years-panel"><div className="panel-head"><div><h3>Attendance by academic year</h3><p>Average attendance across every Cyber Security student in each year.</p></div><span className="soft-pill"><Activity size={14}/> Year overview</span></div><div className="hod-year-cards">{["1st Year","2nd Year","3rd Year","4th Year"].map(year=>{const yearStudents=students.filter(s=>s.branch===branch&&s.year===year);const avg=yearStudents.length?Math.round(yearStudents.reduce((sum,s)=>sum+s.overall,0)/yearStudents.length):0;return <button key={year} className={`hod-year-card ${hodYear===year?"active":""}`} onClick={()=>setHodYear(year)}><span>{year}</span><strong>{avg}%</strong><small>{yearStudents.length} students · average attendance</small><div className="progress-track"><div style={{width:`${avg}%`}}/></div></button>})}</div></div>
      <div className="panel table-panel"><div className="panel-head"><div><h3>{branch} · {hodYear} student performance</h3><p>Attendance and subject-level mid marks from sample demo records.</p></div></div><div className="table-scroll"><table className="hod-performance-table"><thead><tr><th>Student</th><th>Roll no.</th><th>Year / section</th><th>Overall attendance</th><th>Subject performance · attendance / mid mark</th><th>Certificates</th><th>Semester exam eligibility</th></tr></thead><tbody>{branchStudents.map(student=><tr key={student.id}><td><strong>{student.name}</strong></td><td>{student.id}</td><td>{student.year} · {student.section}</td><td><strong>{student.overall}%</strong><Status value={student.overall} threshold={threshold}/></td><td><div className="hod-subject-list">{yearSubjects.map((subject,index)=>{const record=getSubjectRecord(student,subject,index);return <span key={subject.code}><b>{subject.name}</b> {record.attendance}% · {record.mark}/{record.outOf}</span>})}</div></td><td><strong>{studentCertificates(student).length}</strong><div className="hod-cert-list">{studentCertificates(student).length?studentCertificates(student).map(c=><small key={c.id}>{c.title} · {c.date}</small>):<small>No sample certificates</small>}</div></td><td><span className={`status ${eligible(student)?"safe":"danger"}`}>{eligible(student)?"Eligible":"Not eligible"}</span><small className="table-sub">{eligible(student)?"Meets demo checks":"Attendance or marks below check"}</small></td></tr>)}</tbody></table>{branchStudents.length===0&&<div className="empty-state"><Users size={26}/><strong>No sample records for {hodYear}</strong><span>Year-wise sample records are included for Cyber Security.</span></div>}</div></div>
      <div className="panel info-banner"><ShieldCheck size={20}/><div><strong>Demo eligibility rule</strong><p>A student is marked eligible when overall attendance meets the configured {threshold}% threshold and each subject mid mark is at least 12/30. Your institution's official rules should replace this sample rule.</p></div></div>
    </>;
  }

  function StudentTable({ title, list }) {
    return <div className="panel table-panel"><div className="panel-head"><div><h3>{title || "Assigned students"}</h3><p>Attendance status and follow-up priority</p></div>{role==="mentor"&&<button className="text-button" onClick={()=>setPage("people")}>View all →</button>}</div><div className="table-scroll"><table><thead><tr><th>Student</th><th>Roll number</th><th>Attendance</th><th>Status</th><th>Mentor</th></tr></thead><tbody>{list.map(s=><tr key={s.id}><td><div className="student-cell"><div className="tiny-avatar">{s.name.split(" ").map(x=>x[0]).join("").slice(0,2)}</div><strong>{s.name}</strong></div></td><td>{s.id}</td><td><strong>{s.overall}%</strong></td><td><Status value={s.overall} threshold={threshold}/></td><td>{s.mentor}</td></tr>)}</tbody></table>{list.length===0&&<div className="empty-state">No students in this list.</div>}</div></div>;
  }

  function AttendancePage() {
    return <>
      <SectionTitle eyebrow="ACADEMIC PERFORMANCE" title="Attendance analysis" description="Track semester performance and subject-wise attendance."/>
      <div className="metric-grid"><Metric label="Overall attendance" value={`${overall}%`} note="Across current subjects" icon={Activity}/><Metric label="Classes attended" value={subjects.reduce((a,s)=>a+s.attended,0)} note="Current semester" icon={Check} tone="green"/><Metric label="Classes missed" value={subjects.reduce((a,s)=>a+s.conducted-s.attended,0)} note="Current semester" icon={CalendarDays} tone="orange"/><Metric label="Required threshold" value={`${threshold}%`} note="Configured target" icon={ShieldCheck} tone="purple"/></div>
      <div className="panel table-panel"><div className="panel-head"><div><h3>Subject-wise attendance</h3><p>Detailed attendance breakdown</p></div>{role==="faculty"&&<div className="welcome-actions"><button className="outline-button" onClick={()=>setModal({type:"live-session"})}><Activity size={15}/> Live session</button><button className="primary-button small" onClick={()=>setModal({type:"attendance"})}><Pencil size={15}/> Edit records</button></div>}</div><div className="table-scroll"><table><thead><tr><th>Subject</th><th>Faculty</th><th>Attended</th><th>Conducted</th><th>Percentage</th><th>Status</th><th>Recovery</th></tr></thead><tbody>{subjects.map((s,i)=>{const p=pct(s.attended,s.conducted);return <tr key={s.code}><td><strong>{s.name}</strong><small className="table-sub">{s.code}</small></td><td>{s.faculty}</td><td>{s.attended}</td><td>{s.conducted}</td><td><div className="table-progress"><div className="progress-track"><div style={{width:`${p}%`}} className={statusFor(p,threshold)}/></div><strong>{p}%</strong></div></td><td><Status value={p} threshold={threshold}/></td><td>{p>=threshold?"Target met":`${recovery(s.attended,s.conducted,threshold)} classes`}</td></tr>})}</tbody></table></div></div>
      <div className="panel info-banner"><div className="info-symbol"><Sparkles size={20}/></div><div><strong>How recovery is calculated</strong><p>AlertIQ estimates the number of consecutive future classes you need to attend to reach the configured threshold. It assumes no additional absences and uses the current conducted-class count.</p></div></div>
    </>;
  }

  function AlertsPage() {
    if (role === "hod") {
      const atRiskStudents = students.filter(s => s.overall < threshold);
      return <>
        <SectionTitle eyebrow="HOD REVIEW" title="Condonation risk alerts" description="Review students below the college attendance threshold and prepare a follow-up notice."/>
        <div className="alert-summary"><div><div className="alert-big">{atRiskStudents.length}</div><strong>Students below {threshold}%</strong><p>Demo notice actions add an item to this session's notification inbox.</p></div><AlertTriangle size={34}/></div>
        <div className="panel table-panel"><div className="panel-head"><div><h3>Students needing follow-up</h3><p>Check attendance and create a condonation reminder</p></div></div><div className="table-scroll"><table><thead><tr><th>Student</th><th>Roll number</th><th>Branch</th><th>Attendance</th><th>Gap</th><th>Action</th></tr></thead><tbody>{atRiskStudents.map(s=><tr key={s.id}><td><strong>{s.name}</strong></td><td>{s.id}</td><td>{s.branch}</td><td><strong>{s.overall}%</strong></td><td>{threshold-s.overall} pts below threshold</td><td><button className="outline-button small" onClick={()=>{addNotification("Condonation follow-up",`${s.name} (${s.id}) is at ${s.overall}%. Please contact the HOD office about attendance requirements.`);showToast("Demo reminder added to the notification inbox.");}}>Create reminder</button></td></tr>)}</tbody></table>{atRiskStudents.length===0&&<div className="empty-state">No students are currently below the configured threshold.</div>}</div></div>
        <div className="panel"><div className="panel-head"><div><h3>HOD notification inbox</h3><p>Local demo reminders</p></div><button className="text-button" onClick={()=>setNotifications(ns=>ns.map(n=>({...n,unread:false})))}>Mark all as read</button></div><div className="notification-list">{notifications.map(n=><div className={`notification-row ${n.unread?"unread":""}`} key={n.id}><div className="notification-icon"><Bell size={17}/></div><div><strong>{n.title}</strong><p>{n.text}</p><small>{n.time}</small></div>{n.unread&&<i/>}</div>)}</div></div>
      </>;
    }
    const atRisk = subjects.filter(s=>pct(s.attended,s.conducted)<threshold);
    return <>
      <SectionTitle eyebrow="PROACTIVE SUPPORT" title="Smart alerts" description="Attendance warnings and recommended next steps."/>
      <div className="alert-summary"><div><div className="alert-big">{atRisk.length}</div><strong>Subjects need attention</strong><p>Based on the {threshold}% attendance requirement.</p></div><AlertTriangle size={34}/></div>
      <div className="panel"><div className="panel-head"><div><h3>Attendance recovery alerts</h3><p>Subject-wise status and suggested action</p></div></div><div className="alert-list">{subjects.map(s=>{const p=pct(s.attended,s.conducted);return <div className="alert-row" key={s.code}><div className={`alert-symbol ${p<threshold?"danger":"ok"}`}>{p<threshold?<AlertTriangle size={18}/>:<Check size={18}/>}</div><div className="alert-content"><strong>{s.name}</strong><p>{p<threshold?`Your attendance is ${p}%. Attend the next ${recovery(s.attended,s.conducted,threshold)} consecutive classes to reach ${threshold}%.`:`Your attendance is ${p}%. You are meeting the required threshold.`}</p><small>{s.code} · {s.attended}/{s.conducted} classes</small></div><Status value={p} threshold={threshold}/></div>})}</div></div>
      <div className="panel"><div className="panel-head"><div><h3>Notification inbox</h3><p>Recent updates from AlertIQ</p></div><button className="text-button" onClick={()=>setNotifications(ns=>ns.map(n=>({...n,unread:false})))}>Mark all as read</button></div><div className="notification-list">{notifications.map(n=><div className={`notification-row ${n.unread?"unread":""}`} key={n.id}><div className="notification-icon"><Bell size={17}/></div><div><strong>{n.title}</strong><p>{n.text}</p><small>{n.time}</small></div>{n.unread&&<i/>}</div>)}</div></div>
    </>;
  }

  function MidMarksPage() {
    if (role === "student") return <>
      <SectionTitle eyebrow="MY SEMESTER RESULTS" title="My subject mid marks" description={`All current semester subject marks for ${studentName}.`} />
      <div className="panel marks-summary"><div className="marks-summary-icon"><Award size={21}/></div><div><strong>Semester mid marks</strong><small>{studentBranch} · {studentYear} · marks out of 30</small></div><span>{subjects.length} subjects</span></div>
      <div className="panel table-panel"><div className="panel-head"><div><h3>Subject results</h3><p>Your published subject marks and percentages.</p></div></div><div className="table-scroll"><table><thead><tr><th>Subject</th><th>Code</th><th>Mid mark</th><th>Percentage</th><th>Result</th></tr></thead><tbody>{subjects.map(s=><tr key={s.code}><td><strong>{s.name}</strong></td><td>{s.code}</td><td><strong>{s.midMark} / {s.midOutOf}</strong></td><td><div className="table-progress"><div className="progress-track"><div style={{width:`${pct(s.midMark,s.midOutOf)}%`}}/></div><strong>{pct(s.midMark,s.midOutOf)}%</strong></div></td><td><span className={`status ${s.midMark>=12?"safe":"critical"}`}>{s.midMark>=12?"Pass":"Needs support"}</span></td></tr>)}</tbody></table></div></div>
      <div className="panel info-banner"><ShieldCheck size={20}/><div><strong>Semester marks</strong><p>Marks shown here are sample demo records. Ask your faculty office for verified results.</p></div></div>
    </>;
    if (role === "hod") {
      const branch="Cyber Security";const roster=students.filter(s=>s.branch===branch&&s.year===hodYear);const selected=roster.find(s=>s.id===hodSelectedMarkStudent)||roster[0];const yearSubjects=hodYear==="3rd Year"?subjects:(hodSubjectsByYear[hodYear]||[]);
      return <><SectionTitle eyebrow="HOD ACADEMIC REVIEW" title="Student mid marks" description={`Select a student in ${branch} · ${hodYear} to review all subject marks.`}/>
        <div className="hod-scope panel"><div><label className="field-label">Department</label><strong>{branch}</strong><small>Restricted to this HOD's assigned branch.</small></div><div><label className="field-label">Academic year</label><select value={hodYear} onChange={e=>{setHodYear(e.target.value);setHodSelectedMarkStudent("");}}>{["1st Year","2nd Year","3rd Year","4th Year"].map(y=><option key={y}>{y}</option>)}</select></div><div className="scope-note"><Users size={17}/><span>{roster.length} students · select a name to view their marks</span></div></div>
        <div className="hod-marks-layout"><div className="panel hod-student-list"><div className="panel-head"><div><h3>{hodYear} students</h3><p>All students in the selected year</p></div><span className="soft-pill">{roster.length} total</span></div>{roster.map(s=><button key={s.id} className={`hod-student-button ${(selected?.id===s.id)?"active":""}`} onClick={()=>setHodSelectedMarkStudent(s.id)}><span className="tiny-avatar">{s.name.split(" ").map(x=>x[0]).join("").slice(0,2)}</span><span><strong>{s.name}</strong><small>{s.id} · {s.overall}% attendance</small></span><span className="student-arrow">→</span></button>)}</div>
          <div className="panel table-panel hod-mark-detail"><div className="panel-head"><div><h3>{selected?selected.name:"No students in this year"}</h3><p>{selected?`${selected.id} · ${branch} · ${hodYear} · all subject mid marks`:"Choose another year to view its student list."}</p></div>{selected&&<span className="soft-pill"><Activity size={14}/>{selected.overall}% attendance</span>}</div>{selected?<div className="table-scroll"><table><thead><tr><th>Subject</th><th>Code</th><th>Mid mark</th><th>Percentage</th><th>Attendance</th></tr></thead><tbody>{yearSubjects.map((subject,index)=>{const shift=((selected.id.charCodeAt(selected.id.length-1)+index)%9)-4;const mark=Math.max(0,Math.min(subject.midOutOf,subject.midMark+shift));const attendance=Math.max(0,Math.min(100,pct(subject.attended,subject.conducted)+shift));return <tr key={subject.code}><td><strong>{subject.name}</strong></td><td>{subject.code}</td><td><strong>{mark} / {subject.midOutOf}</strong></td><td>{pct(mark,subject.midOutOf)}%</td><td>{attendance}%</td></tr>})}</tbody></table></div>:<div className="empty-state"><Users size={25}/><strong>No sample records for {hodYear}</strong></div>}</div>
        </div><div className="panel info-banner"><ShieldCheck size={20}/><div><strong>Sample academic records</strong><p>Student marks are illustrative demo data and should be replaced by verified institutional records.</p></div></div>
      </>;
    }
    const canPost = role === "faculty";
    const taught = facultyRecords.filter(s => s.faculty === facultyName && s.branch === facultyBranch && s.year === facultyYear);
    return <>
      <SectionTitle eyebrow="FACULTY ASSESSMENT RECORDS" title="My subject mid marks" description={`Review and post ${facultyName}'s marks for the selected branch, subject and year.`} action={<span className="soft-pill"><Pencil size={13}/> Faculty: {facultyName}</span>}/>
      <div className="timetable-scope panel"><div><label className="field-label">Branch</label><select value={facultyBranch} onChange={e=>setFacultyBranch(e.target.value)}>{["Cyber Security","Computer Science","IoT","AIML","ECE","Mechanical","Civil"].map(b=><option key={b}>{b}</option>)}</select></div><div><label className="field-label">Academic year</label><select value={facultyYear} onChange={e=>setFacultyYear(e.target.value)}>{["1st Year","2nd Year","3rd Year","4th Year"].map(y=><option key={y}>{y}</option>)}</select></div><div className="scope-note"><BookOpen size={17}/><span>{taught.length} assigned subject{taught.length===1?"":"s"} for {facultyBranch} · {facultyYear}</span></div></div>
      <div className="panel table-panel"><div className="panel-head"><div><h3>{facultyBranch} · {facultyYear}</h3><p>Attendance and mid marks for subjects assigned to {facultyName}. Demo marks out of 30.</p></div></div><div className="table-scroll"><table><thead><tr><th>Subject</th><th>Code</th><th>Faculty</th><th>Attendance</th><th>Mid mark</th><th>Percentage</th><th>Action</th></tr></thead><tbody>{taught.map(s=><tr key={s.code}><td><strong>{s.name}</strong></td><td>{s.code}</td><td>{facultyName}</td><td>{pct(s.attended,s.conducted)}%</td><td><strong>{s.midMark} / {s.midOutOf}</strong></td><td>{pct(s.midMark,s.midOutOf)}%</td><td>{canPost?<button className="outline-button small" onClick={()=>setModal({type:"midmarks",code:s.code})}>Update mark</button>:<span className="muted">Published</span>}</td></tr>)}</tbody></table>{taught.length===0&&<div className="empty-state"><BookOpen size={25}/><strong>No assigned subjects in this selection</strong><span>Choose a branch and year where {facultyName} teaches.</span></div>}</div></div>
      <div className="panel info-banner"><ShieldCheck size={20}/><div><strong>Demo assessment records</strong><p>Updates are held in this browser session only. Connect an authorized academic records service before using real marks.</p></div></div>
    </>;
  }

  function CoursesPage() {
    return <>
      <SectionTitle eyebrow="PERSONALIZED LEARNING" title="Recommended courses" description={`Learning suggestions based on your ${studentBranch} branch and ${studentYear}.`}/>
      <div className="course-filter"><div><label className="field-label">Your branch</label><select value={studentBranch} onChange={e=>setStudentBranch(e.target.value)}>{Object.keys(coursesByBranch).map(b=><option key={b}>{b}</option>)}</select></div><div><label className="field-label">Academic year</label><select value={studentYear} onChange={e=>setStudentYear(e.target.value)}>{["1st Year","2nd Year","3rd Year","4th Year"].map(y=><option key={y}>{y}</option>)}</select></div></div>
      <div className="course-grid">{courses.map((c,i)=><div className="course-card" key={c[0]}><div className={`course-art art-${i%4}`}><BookOpen size={26}/><span>ALERTIQ LEARNING</span></div><div className="course-body"><div className="course-tags"><span>{c[2]}</span><span>{c[3]}</span></div><h3>{c[0]}</h3><p>Build practical skills and strengthen your academic learning pathway.</p><small>Provider: {c[1]}</small><button className="outline-button full" onClick={()=>showToast("Course link can be configured by the administrator.")}>Explore course <span>↗</span></button></div></div>)}</div>
      <div className="info-banner panel"><Sparkles size={20}/><div><strong>Personalized learning</strong><p>Course suggestions change when you update your branch. Administrators can add verified course links in the connected version.</p></div></div>
    </>;
  }

  function TimetablePage() {
    const days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    const canEdit = role==="faculty" || role==="hod";
    const scopedBranch = role === "hod" ? "Cyber Security" : facultyBranch;
    const scopedYear = role === "hod" ? hodTimetableYear : facultyYear;
    const dayRows = timetable.filter(t=>t.day===selectedDay && t.branch===scopedBranch && t.year===scopedYear && (role!=="faculty" || t.faculty===facultyName));
    return <>
      <SectionTitle eyebrow="CLASS SCHEDULE" title={role==="faculty"?"My assigned classes":"Class timetable"} description={role==="faculty"?"See only your assigned classes for the selected branch, year and day.":"View the latest weekly schedule and classroom details."} action={canEdit&&<button className="primary-button" onClick={()=>setModal({type:"timetable",index:null,entry:{day:selectedDay,branch:scopedBranch,year:scopedYear}})}><Plus size={16}/> Add period</button>}/>
      {(role==="faculty"||role==="hod")&&<div className="timetable-scope panel">{role==="faculty"&&<div><label className="field-label">Branch</label><select value={facultyBranch} onChange={e=>setFacultyBranch(e.target.value)}>{["Cyber Security","Computer Science","IoT","AIML","ECE","Mechanical","Civil"].map(b=><option key={b}>{b}</option>)}</select></div>}<div><label className="field-label">Academic year</label><select value={role==="hod"?hodTimetableYear:facultyYear} onChange={e=>role==="hod"?setHodTimetableYear(e.target.value):setFacultyYear(e.target.value)}>{["1st Year","2nd Year","3rd Year","4th Year"].map(y=><option key={y}>{y}</option>)}</select></div><div className="scope-note"><Users size={17}/><span>{role==="hod"?<>Showing the <strong>{scopedBranch} HOD</strong> timetable for {scopedYear}</>:<>Showing <strong>{facultyName}</strong> classes for {scopedBranch} · {scopedYear}</>}</span></div></div>}
      <div className="day-tabs">{days.map(d=><button key={d} className={selectedDay===d?"selected":""} onClick={()=>setSelectedDay(d)}>{d.slice(0,3)}</button>)}</div>
      <div className="panel table-panel"><div className="panel-head"><div><h3>{selectedDay} · {scopedBranch} · {scopedYear}</h3><p>{dayRows.length} scheduled classes</p></div>{canEdit&&<span className="soft-pill"><Pencil size={13}/> Editable by authorized staff</span>}</div>
        {dayRows.length?dayRows.map((t,i)=><div className="timetable-row" key={i}><div className="time-block"><Clock3 size={15}/>{t.time}</div><div className="timetable-subject"><strong>{t.subject}</strong><small>{t.faculty} · {t.branch} · {t.year}</small></div><div className="room-tag">{t.room}</div>{canEdit&&<div className="row-actions"><button className="icon-button" onClick={()=>setModal({type:"timetable",index:timetable.indexOf(t),entry:t})}><Pencil size={15}/></button><button className="icon-button danger-icon" onClick={()=>{setTimetable(old=>old.filter(x=>x!==t));showToast("Period deleted in this demo.");}}><Trash2 size={15}/></button></div>}</div>):<div className="empty-state"><CalendarDays size={28}/><strong>No classes scheduled for this selection</strong><span>Choose a different day, branch or year, or add a timetable period.</span></div>}
      </div>
      {!canEdit&&<div className="info-banner panel"><Bell size={19}/><div><strong>Timetable updates</strong><p>Faculty and HODs manage schedule changes. Students can view the latest published timetable here.</p></div></div>}
    </>;
  }

  function CertificationsPage() {
    const visibleCertificates = role === "student" ? certificates.filter(c => c.studentId === studentId) : certificates;
    return <>
      <SectionTitle eyebrow="ACHIEVEMENTS" title="My certifications" description="Keep your learning achievements organised in one place." action={<button className="primary-button" onClick={()=>setModal({type:"certificate"})}><UploadCloud size={16}/> Upload certificate</button>}/>
      <div className="metric-grid"><Metric label="Uploaded certificates" value={visibleCertificates.length} note="In this browser session" icon={Award}/><Metric label="Pending review" value={visibleCertificates.filter(c=>c.status==="Pending review").length} note="Awaiting mentor review" icon={Clock3} tone="orange"/><Metric label="Verified" value={visibleCertificates.filter(c=>c.status==="Verified").length} note="Reviewed achievements" icon={ShieldCheck} tone="green"/><Metric label="Supported formats" value="PDF / Images" note="Certificate files" icon={FileText} tone="purple"/></div>
      {visibleCertificates.length===0?<div className="panel empty-cert"><div className="empty-art"><Award size={32}/></div><h3>Your certificate portfolio starts here</h3><p>Upload course completion certificates, workshop achievements and other academic credentials.</p><button className="primary-button" onClick={()=>setModal({type:"certificate"})}><Plus size={16}/> Add your first certificate</button></div>:<><div className="sample-note"><Sparkles size={15}/> Sample student certificates are clearly marked; upload a real file to add an actual credential.</div><div className="certificate-grid">{visibleCertificates.map(c=><div className="certificate-card" key={c.id}><div className="certificate-preview"><Award size={34}/><span>{c.sample?"SAMPLE RECORD":"ACHIEVEMENT"}</span></div><div className="certificate-details"><strong>{c.title}</strong><small>{c.issuer} · {c.date}</small><span className={`status ${c.status==="Verified"?"safe":"warning"}`}>{c.status}</span>{c.url?<a href={c.url} target="_blank" rel="noreferrer">View file ↗</a>:<small>Demo entry · no certificate file attached</small>}</div></div>)}</div></>}
      <div className="info-banner panel"><ShieldCheck size={20}/><div><strong>Certificate privacy</strong><p>Your certificates should only be visible to you and authorized reviewers such as your assigned mentor or faculty.</p></div></div>
    </>;
  }

  function PeoplePage() {
    const isMentor = role==="mentor";
    const list = isMentor ? students.filter(s=>s.mentor==="Dr. Meera") : students;
    return <>
      <SectionTitle eyebrow={isMentor?"MENTORSHIP":"ACADEMIC PEOPLE"} title={isMentor?"My mentees":"Student directory"} description={isMentor?"Review assigned students and their attendance progress.":"Search student records and review academic attendance status."}/>
      <div className="table-toolbar"><div className="search-box"><Search size={16}/><input placeholder="Search by name or roll number..." value={search} onChange={e=>setSearch(e.target.value)}/></div><span className="soft-pill">{list.filter(s=>`${s.name} ${s.id}`.toLowerCase().includes(search.toLowerCase())).length} students</span></div>
      <StudentTable title="Student attendance overview" list={list.filter(s=>`${s.name} ${s.id}`.toLowerCase().includes(search.toLowerCase()))}/>
    </>;
  }

  function openEditAttendance() {
    setModal({type:"attendance"});
  }

  if (!signedIn) return <LoginPage selectedRole={role} onRoleChange={setRole} onLogin={()=>{setPage("dashboard");setSignedIn(true);}} />;
  return <div className="app-shell"><Sidebar/><main className="main-area"><Header/><div className="content">
    {page==="dashboard"?<Dashboard/>:page==="attendance"?<AttendancePage/>:page==="midmarks"?<MidMarksPage/>:page==="alerts"?<AlertsPage/>:page==="courses"?<CoursesPage/>:page==="timetable"?<TimetablePage/>:page==="certifications"?<CertificationsPage/>:<PeoplePage/>}
    <footer className="footer">© 2026 AlertIQ <span>·</span> Smart Academic Intelligence <span>·</span> Frontend demonstration</footer>
  </div></main>
  {toast&&<div className="toast"><Check size={17}/>{toast}</div>}
  {modal?.type==="timetable"&&<TimetableModal entry={modal.entry} onClose={()=>setModal(null)} onSave={entry=>saveTimetable(entry,modal.index)}/>}
  {modal?.type==="certificate"&&<CertificateModal onClose={()=>setModal(null)} onSave={addCertificate}/>}
  {modal?.type==="attendance"&&<AttendanceModal subjects={subjects} onClose={()=>setModal(null)} onSave={updateSubject}/>}
  {modal?.type==="live-session"&&<LiveSessionModal subjects={subjects} students={students} onClose={()=>setModal(null)} onSave={saveLiveSession}/>}
  {modal?.type==="midmarks"&&<MidMarkModal subject={facultyRecords.find(s=>s.code===modal.code)} onClose={()=>setModal(null)} onSave={mark=>saveMidMark(modal.code,mark)}/>}
  </div>;
}

function LoginPage({selectedRole,onRoleChange,onLogin}) {
  const options = [
    { id:"student", title:"Student", detail:"Attendance, marks and alerts", icon:GraduationCap, tint:"blue" },
    { id:"faculty", title:"Faculty", detail:"Live attendance and assessments", icon:Users, tint:"pink" },
    { id:"hod", title:"HOD", detail:"Department performance overview", icon:Building2, tint:"violet" }
  ];
  return <main className="login-page"><div className="login-glow login-glow-blue"/><div className="login-glow login-glow-pink"/><section className="login-shell"><div className="login-brand-panel"><img className="login-logo" src={`${import.meta.env.BASE_URL}alertiq-logo.svg`} alt="AlertIQ — Stay Informed. Stay Ahead."/><div className="login-brand-copy"><span className="login-eyebrow">SMART ACADEMIC INTELLIGENCE</span><h1>Stay informed.<br/><em>Stay ahead.</em></h1><p>One clear view of attendance, academic progress and the next step forward.</p><div className="login-orbit orbit-one"/><div className="login-orbit orbit-two"/><div className="login-mini-stat"><span className="mini-stat-dot"/> Academic insights, in real time</div></div></div><div className="login-form-panel"><div className="login-form-heading"><span className="login-kicker">WELCOME TO ALERTIQ</span><h2>Choose your workspace</h2><p>Select your role to open the matching demo dashboard.</p></div><div className="role-cards">{options.map(o=>{const Icon=o.icon;return <button key={o.id} className={`role-card ${selectedRole===o.id?"selected":""}`} onClick={()=>onRoleChange(o.id)}><span className={`role-card-icon ${o.tint}`}><Icon size={20}/></span><span className="role-card-copy"><strong>{o.title}</strong><small>{o.detail}</small></span><span className="role-check">✓</span></button>;})}</div><button className="login-continue" onClick={onLogin}>Continue to {selectedRole === "hod" ? "HOD" : roleNames[selectedRole]} workspace <span>→</span></button><div className="login-demo-hint"><ShieldCheck size={15}/><span>Demo access · no password or real sign-in is connected</span></div><div className="login-footer">© 2026 AlertIQ <span>·</span> Smart academic insights</div></div></section></main>;
}

function TimetableModal({entry,onClose,onSave}) {
  const [form,setForm]=useState({day:"Monday",time:"09:00 – 10:00",subject:"",faculty:"",room:"",branch:"Cyber Security",year:"3rd Year",...entry});
  const change=(key,value)=>setForm(f=>({...f,[key]:value}));
  return <Modal title={entry?"Edit timetable period":"Add timetable period"} onClose={onClose}><div className="form-grid">
    <label>Day<select value={form.day} onChange={e=>change("day",e.target.value)}>{["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"].map(d=><option key={d}>{d}</option>)}</select></label>
    <label>Time<input value={form.time} onChange={e=>change("time",e.target.value)} placeholder="09:00 – 10:00"/></label>
    <label className="span-two">Subject<input value={form.subject} onChange={e=>change("subject",e.target.value)} placeholder="Enter subject name"/></label>
    <label>Faculty<input value={form.faculty} onChange={e=>change("faculty",e.target.value)} placeholder="Faculty name"/></label>
    <label>Room<input value={form.room} onChange={e=>change("room",e.target.value)} placeholder="Room / Lab"/></label>
    <label>Branch<select value={form.branch||"Cyber Security"} onChange={e=>change("branch",e.target.value)}>{["Cyber Security","Computer Science","IoT","AIML","ECE","Mechanical","Civil"].map(b=><option key={b}>{b}</option>)}</select></label>
    <label>Academic year<select value={form.year||"3rd Year"} onChange={e=>change("year",e.target.value)}>{["1st Year","2nd Year","3rd Year","4th Year"].map(y=><option key={y}>{y}</option>)}</select></label>
  </div><div className="modal-actions"><button className="outline-button" onClick={onClose}>Cancel</button><button className="primary-button" onClick={()=>onSave(form)}>Save timetable</button></div></Modal>;
}
function CertificateModal({onClose,onSave}) {
  const [file,setFile]=useState(null),[title,setTitle]=useState(""),[issuer,setIssuer]=useState(""),[date,setDate]=useState("2026-12-23");
  return <Modal title="Upload a certificate" onClose={onClose}><div className="form-grid">
    <label className="span-two">Certificate title<input value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. Introduction to Cybersecurity"/></label>
    <label className="span-two">Issuing organization<input value={issuer} onChange={e=>setIssuer(e.target.value)} placeholder="e.g. Cisco Networking Academy"/></label>
    <label className="span-two">Completion date<input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label>
    <label className="span-two upload-field"><UploadCloud size={22}/><strong>{file?file.name:"Choose certificate file"}</strong><small>PDF, PNG, JPG or JPEG</small><input type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={e=>setFile(e.target.files?.[0]||null)}/></label>
  </div><div className="modal-actions"><button className="outline-button" onClick={onClose}>Cancel</button><button className="primary-button" onClick={()=>onSave(file,title,issuer,date)}>Upload certificate</button></div></Modal>;
}
function AttendanceModal({subjects,onClose,onSave}) {
  const [index,setIndex]=useState(0),[attended,setAttended]=useState(subjects[0].attended),[conducted,setConducted]=useState(subjects[0].conducted);
  const select=i=>{setIndex(i);setAttended(subjects[i].attended);setConducted(subjects[i].conducted);};
  return <Modal title="Update subject attendance" onClose={onClose}><div className="form-grid"><label className="span-two">Subject<select value={index} onChange={e=>select(Number(e.target.value))}>{subjects.map((s,i)=><option value={i} key={s.code}>{s.name}</option>)}</select></label><label>Classes attended<input type="number" min="0" value={attended} onChange={e=>setAttended(e.target.value)}/></label><label>Total conducted<input type="number" min="1" value={conducted} onChange={e=>setConducted(e.target.value)}/></label></div><div className="modal-actions"><button className="outline-button" onClick={onClose}>Cancel</button><button className="primary-button" onClick={()=>{if(Number(attended)>Number(conducted)||Number(attended)<0||Number(conducted)<1)return;onSave(index,attended,conducted);onClose();}}>Save attendance</button></div></Modal>;
}
function LiveSessionModal({subjects,students,onClose,onSave}) {
  const [code,setCode]=useState(subjects[0].code);
  const [present,setPresent]=useState(()=>Object.fromEntries(students.map((s,i)=>[s.id,i!==3])));
  const toggle=id=>setPresent(old=>({...old,[id]:!old[id]}));
  return <Modal title="Post live class attendance" onClose={onClose}><p className="modal-intro">Choose today's Cyber Security class, mark the live roster, then post the sample session.</p><div className="form-grid"><label className="span-two">Subject<select value={code} onChange={e=>setCode(e.target.value)}>{subjects.map(s=><option value={s.code} key={s.code}>{s.name} · {s.code}</option>)}</select></label></div><div className="live-roster">{students.map(s=><label className="roster-row" key={s.id}><span><strong>{s.name}</strong><small>{s.id} · {s.section}</small></span><span className={`attendance-toggle ${present[s.id]?"checked":""}`}>{present[s.id]?"Present":"Absent"}<input type="checkbox" checked={!!present[s.id]} onChange={()=>toggle(s.id)}/></span></label>)}</div><div className="modal-actions"><button className="outline-button" onClick={onClose}>Cancel</button><button className="primary-button" onClick={()=>onSave(code,present)}>Post attendance</button></div></Modal>;
}
function MidMarkModal({subject,onClose,onSave}) {
  const [mark,setMark]=useState(subject?.midMark??0);
  return <Modal title={`Post ${subject?.name} mid mark`} onClose={onClose}><p className="modal-intro">Enter the sample student's score out of {subject?.midOutOf}.</p><label className="field-label">Mid-term score<input type="number" min="0" max={subject?.midOutOf} value={mark} onChange={e=>setMark(e.target.value)}/></label><div className="modal-actions"><button className="outline-button" onClick={onClose}>Cancel</button><button className="primary-button" onClick={()=>Number(mark)>=0&&Number(mark)<=subject?.midOutOf&&onSave(mark)}>Publish marks</button></div></Modal>;
}




