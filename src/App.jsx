import { useState, useEffect } from "react";
import {
  LayoutDashboard, Car, CalendarDays, Users, Wrench, BarChart3,
  Bell, Settings, Plus, Search, TrendingUp, TrendingDown,
  AlertTriangle, CheckCircle2, XCircle, Edit2, Trash2, Eye, X,
  Menu, ArrowRight, Zap, Shield, Check, RefreshCw, MoreVertical,
  MapPin, Phone, Mail, FileText, Camera, ChevronLeft, ChevronRight,
  Building2, CreditCard, Banknote, DollarSign
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line
} from "recharts";

/* ─────────────────────────────────────────────────────────────
   GLOBAL STYLES
───────────────────────────────────────────────────────────── */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    html { font-size: 16px; }

    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      background: #020617;
      color: #E2E8F0;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    ::-webkit-scrollbar { width: 4px; height: 4px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #1E293B; border-radius: 99px; }

    /* Grid texture background */
    .page-bg {
      background-color: #020617;
      background-image:
        linear-gradient(rgba(59,130,246,0.025) 1px, transparent 1px),
        linear-gradient(90deg, rgba(59,130,246,0.025) 1px, transparent 1px);
      background-size: 48px 48px;
    }

    /* ── Animations ── */
    @keyframes fadeIn  { from { opacity: 0; }                              to { opacity: 1; } }
    @keyframes fadeUp  { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes slideX  { from { transform: translateX(-100%); }            to { transform: translateX(0); } }
    @keyframes scaleIn { from { opacity: 0; transform: scale(0.96); }      to { opacity: 1; transform: scale(1); } }

    .anim-fade-in  { animation: fadeIn  0.2s ease both; }
    .anim-fade-up  { animation: fadeUp  0.3s cubic-bezier(.22,1,.36,1) both; }
    .anim-slide-x  { animation: slideX  0.28s cubic-bezier(.22,1,.36,1) both; }
    .anim-scale-in { animation: scaleIn 0.22s cubic-bezier(.22,1,.36,1) both; }

    /* ── Focus ── */
    button:focus-visible, input:focus-visible, select:focus-visible {
      outline: 2px solid #3B82F6;
      outline-offset: 2px;
    }
    input, select, textarea, button { font-family: inherit; }
    input::placeholder, textarea::placeholder { color: #475569; }

    /* ── Card ── */
    .card {
      background: #0B1220;
      border: 1px solid #1E293B;
      border-radius: 12px;
    }
    .card-interactive {
      background: #0B1220;
      border: 1px solid #1E293B;
      border-radius: 12px;
      transition: border-color 0.15s, box-shadow 0.15s;
      cursor: pointer;
    }
    .card-interactive:hover {
      border-color: #243044;
      box-shadow: 0 4px 20px rgba(0,0,0,0.3);
    }

    /* ── Nav item ── */
    .nav-item {
      display: flex; align-items: center; gap: 10px;
      width: 100%; padding: 9px 12px;
      border-radius: 8px; border: none;
      cursor: pointer; text-align: left;
      font-size: 14px; font-weight: 400;
      color: #94A3B8;
      background: transparent;
      transition: background 0.12s, color 0.12s;
    }
    .nav-item:hover { background: rgba(59,130,246,0.07); color: #E2E8F0; }
    .nav-item.active {
      background: rgba(59,130,246,0.1);
      color: #3B82F6;
      font-weight: 500;
      box-shadow: inset 2px 0 0 #3B82F6;
    }

    /* ── Table ── */
    .data-table { width: 100%; border-collapse: collapse; }
    .data-table th {
      text-align: left;
      font-size: 11px; font-weight: 600;
      color: #475569;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      padding: 10px 16px;
      border-bottom: 1px solid #1E293B;
      white-space: nowrap;
    }
    .data-table td {
      padding: 12px 16px;
      border-bottom: 1px solid #1E293B;
      vertical-align: middle;
    }
    .data-table tr:last-child td { border-bottom: none; }
    .data-table tbody tr { transition: background 0.1s; }
    .data-table tbody tr:hover { background: rgba(59,130,246,0.04); }

    /* ── Badge ── */
    .badge {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 3px 8px;
      border-radius: 6px;
      font-size: 11px; font-weight: 500;
      white-space: nowrap;
      border: 1px solid transparent;
    }
    .badge-dot {
      width: 5px; height: 5px;
      border-radius: 50%;
      flex-shrink: 0;
    }

    /* ── Input ── */
    .rf-input {
      width: 100%;
      background: #0f1a2e;
      border: 1px solid #1E293B;
      border-radius: 8px;
      color: #E2E8F0;
      font-size: 14px;
      padding: 9px 12px;
      outline: none;
      transition: border-color 0.15s, box-shadow 0.15s;
      appearance: auto;
    }
    .rf-input:focus {
      border-color: #3B82F6;
      box-shadow: 0 0 0 3px rgba(59,130,246,0.12);
    }

    /* ── Btn ── */
    .btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      border: none; cursor: pointer;
      font-size: 14px; font-weight: 500;
      border-radius: 8px;
      padding: 0 16px;
      height: 38px;
      transition: all 0.15s;
      white-space: nowrap;
    }
    .btn-primary { background: #3B82F6; color: #fff; }
    .btn-primary:hover { background: #2563EB; box-shadow: 0 0 12px rgba(59,130,246,0.35); }
    .btn-secondary { background: #0f1a2e; color: #E2E8F0; border: 1px solid #1E293B; }
    .btn-secondary:hover { border-color: #243044; background: #162032; }
    .btn-ghost { background: transparent; color: #94A3B8; }
    .btn-ghost:hover { color: #E2E8F0; background: rgba(255,255,255,0.05); }
    .btn-danger { background: rgba(239,68,68,0.08); color: #EF4444; border: 1px solid rgba(239,68,68,0.15); }
    .btn-danger:hover { background: rgba(239,68,68,0.14); }
    .btn-sm { height: 32px; font-size: 13px; padding: 0 12px; }
    .btn-icon { width: 32px; height: 32px; padding: 0; border-radius: 8px; }

    /* ── Modal ── */
    .modal-overlay {
      position: fixed; inset: 0; z-index: 100;
      display: flex; align-items: center; justify-content: center;
      padding: 16px;
      background: rgba(2, 6, 23, 0.75);
      backdrop-filter: blur(8px);
    }
    .modal-box {
      background: #080f1e;
      border: 1px solid #1E293B;
      border-radius: 16px;
      width: 100%;
      box-shadow: 0 24px 80px rgba(0,0,0,0.6);
      max-height: 90vh;
      display: flex;
      flex-direction: column;
    }
    .modal-header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 18px 20px 14px;
      border-bottom: 1px solid #1E293B;
      flex-shrink: 0;
    }
    .modal-body {
      padding: 20px;
      overflow-y: auto;
      flex: 1;
    }

    /* ── Drawer ── */
    .drawer-overlay {
      position: fixed; inset: 0; z-index: 80;
      background: rgba(2,6,23,0.7);
      backdrop-filter: blur(6px);
    }
    .drawer-panel {
      position: absolute;
      top: 0; left: 0; bottom: 0;
      width: 256px;
      background: #020617;
      border-right: 1px solid #1E293B;
      display: flex; flex-direction: column;
    }

    /* ── Stat card glow ── */
    .glow-blue   { box-shadow: 0 0 28px rgba(59,130,246,0.08); }
    .glow-green  { box-shadow: 0 0 28px rgba(34,197,94,0.08);  }
    .glow-amber  { box-shadow: 0 0 28px rgba(245,158,11,0.08); }
    .glow-violet { box-shadow: 0 0 28px rgba(99,102,241,0.08); }

    /* ── Mobile card rows (replace tables on small screens) ── */
    .mobile-card {
      background: #0B1220;
      border: 1px solid #1E293B;
      border-radius: 10px;
      padding: 14px 16px;
    }
    .mobile-card + .mobile-card { margin-top: 8px; }

    /* ── Responsive helpers ── */
    .hide-mobile  { display: none; }
    .show-mobile  { display: block; }
    @media (min-width: 640px) {
      .hide-mobile  { display: block; }
      .show-mobile  { display: none; }
    }
    .desktop-sidebar { display: none; }
    @media (min-width: 768px) {
      .desktop-sidebar { display: flex !important; }
    }

    /* ── Divider row ── */
    .kv-row {
      display: flex; justify-content: space-between; align-items: center;
      padding: 10px 0;
      border-bottom: 1px solid #1E293B;
    }
    .kv-row:last-child { border-bottom: none; }
  `}</style>
);

/* ─────────────────────────────────────────────────────────────
   DESIGN TOKENS
───────────────────────────────────────────────────────────── */
const C = {
  bg:      "#020617",
  surface: "#0B1220",
  surf2:   "#0f1a2e",
  border:  "#1E293B",
  border2: "#243044",
  blue:    "#3B82F6",
  violet:  "#6366F1",
  green:   "#22C55E",
  amber:   "#F59E0B",
  red:     "#EF4444",
  t1:      "#E2E8F0",
  t2:      "#94A3B8",
  t3:      "#475569",
};

/* ─────────────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────────────── */
const VEHICLES = [
  { id:"V001", make:"Toyota",   model:"Camry 2023",        plate:"D-12345", status:"available",   category:"standard", location:"Dubai Main", mileage:24500, dailyRate:180, insurance:"2025-08-10" },
  { id:"V002", make:"BMW",      model:"X5 2023",           plate:"D-67890", status:"rented",      category:"luxury",   location:"Abu Dhabi",  mileage:8200,  dailyRate:450, insurance:"2025-11-22" },
  { id:"V003", make:"Toyota",   model:"Land Cruiser 2024", plate:"D-11223", status:"maintenance", category:"suv",      location:"Dubai Main", mileage:31000, dailyRate:380, insurance:"2025-06-15" },
  { id:"V004", make:"Nissan",   model:"Patrol 2023",       plate:"S-44556", status:"available",   category:"suv",      location:"Sharjah",    mileage:15600, dailyRate:320, insurance:"2025-09-30" },
  { id:"V005", make:"Mercedes", model:"E-Class 2024",      plate:"D-99887", status:"rented",      category:"luxury",   location:"Dubai Main", mileage:5100,  dailyRate:520, insurance:"2026-01-10" },
  { id:"V006", make:"Honda",    model:"Accord 2023",       plate:"D-33221", status:"available",   category:"standard", location:"Dubai Main", mileage:19800, dailyRate:160, insurance:"2025-07-20" },
  { id:"V007", make:"Kia",      model:"Sportage 2024",     plate:"A-77654", status:"reserved",    category:"suv",      location:"Abu Dhabi",  mileage:2300,  dailyRate:220, insurance:"2026-03-14" },
  { id:"V008", make:"Hyundai",  model:"Tucson 2023",       plate:"D-55443", status:"available",   category:"suv",      location:"Dubai Main", mileage:28900, dailyRate:210, insurance:"2025-10-05" },
];
const CUSTOMERS = [
  { id:"C001", name:"Mohammed Al Rashidi", phone:"+971 50 123 4567", email:"m.rashidi@gmail.com",   nationality:"UAE",   emiratesId:"784-1990-1234567-1",  totalBookings:8,  totalSpent:14200, status:"active" },
  { id:"C002", name:"Sarah Johnson",       phone:"+971 55 987 6543", email:"sarah.j@email.com",      nationality:"UK",    passportNo:"GH1234567",           totalBookings:3,  totalSpent:5600,  status:"active" },
  { id:"C003", name:"Priya Sharma",        phone:"+971 52 456 7890", email:"priya.s@corp.ae",         nationality:"India", passportNo:"K8765432",            totalBookings:12, totalSpent:28900, status:"vip" },
  { id:"C004", name:"Omar Abdullah",       phone:"+971 56 321 0987", email:"omar.a@business.com",     nationality:"UAE",   emiratesId:"784-1985-7654321-2",  totalBookings:1,  totalSpent:1800,  status:"active" },
  { id:"C005", name:"James Williams",      phone:"+971 50 654 3210", email:"jwilliams@company.com",   nationality:"USA",   passportNo:"P12345678",           totalBookings:5,  totalSpent:9300,  status:"blacklisted" },
];
const BOOKINGS = [
  { id:"BK001", ref:"RF-A1B2C3", customer:"Mohammed Al Rashidi", customerId:"C001", vehicle:"Toyota Camry 2023",    vehicleId:"V001", plate:"D-12345", start:"2025-01-15", end:"2025-01-22", status:"active",    amount:1260, paid:1260, deposit:2000 },
  { id:"BK002", ref:"RF-D4E5F6", customer:"Sarah Johnson",       customerId:"C002", vehicle:"BMW X5 2023",          vehicleId:"V002", plate:"D-67890", start:"2025-01-18", end:"2025-01-25", status:"active",    amount:3150, paid:3150, deposit:5000 },
  { id:"BK003", ref:"RF-G7H8I9", customer:"Priya Sharma",        customerId:"C003", vehicle:"Mercedes E-Class",     vehicleId:"V005", plate:"D-99887", start:"2025-01-10", end:"2025-01-17", status:"completed", amount:3640, paid:3640, deposit:6000 },
  { id:"BK004", ref:"RF-J1K2L3", customer:"Omar Abdullah",       customerId:"C004", vehicle:"Nissan Patrol 2023",   vehicleId:"V004", plate:"S-44556", start:"2025-01-20", end:"2025-01-23", status:"reserved",  amount:960,  paid:0,    deposit:3000 },
  { id:"BK005", ref:"RF-M4N5O6", customer:"Priya Sharma",        customerId:"C003", vehicle:"Kia Sportage 2024",    vehicleId:"V007", plate:"A-77654", start:"2025-01-08", end:"2025-01-12", status:"completed", amount:880,  paid:880,  deposit:1500 },
  { id:"BK006", ref:"RF-P7Q8R9", customer:"Mohammed Al Rashidi", customerId:"C001", vehicle:"Honda Accord 2023",    vehicleId:"V006", plate:"D-33221", start:"2025-01-25", end:"2025-01-30", status:"reserved",  amount:800,  paid:0,    deposit:1500 },
];
const DEPOSITS = [
  { id:"DP001", bookingRef:"RF-A1B2C3", customer:"Mohammed Al Rashidi", vehicle:"Toyota Camry 2023",  amount:2000, method:"card",   status:"held",     receivedAt:"2025-01-15", receivedBy:"Ahmed K." },
  { id:"DP002", bookingRef:"RF-D4E5F6", customer:"Sarah Johnson",       vehicle:"BMW X5 2023",         amount:5000, method:"card",   status:"held",     receivedAt:"2025-01-18", receivedBy:"Fatima A." },
  { id:"DP003", bookingRef:"RF-G7H8I9", customer:"Priya Sharma",        vehicle:"Mercedes E-Class",    amount:6000, method:"card",   status:"released", receivedAt:"2025-01-10", receivedBy:"Ahmed K.", releasedAt:"2025-01-17" },
  { id:"DP004", bookingRef:"RF-J1K2L3", customer:"Omar Abdullah",       vehicle:"Nissan Patrol 2023",  amount:3000, method:"cash",   status:"held",     receivedAt:"2025-01-20", receivedBy:"Fatima A." },
  { id:"DP005", bookingRef:"RF-M4N5O6", customer:"Priya Sharma",        vehicle:"Kia Sportage 2024",   amount:1500, method:"card",   status:"released", receivedAt:"2025-01-08", receivedBy:"Ahmed K.", releasedAt:"2025-01-12" },
  { id:"DP006", bookingRef:"RF-P7Q8R9", customer:"Mohammed Al Rashidi", vehicle:"Honda Accord 2023",   amount:1500, method:"cheque", status:"pending",  receivedAt:"2025-01-25", receivedBy:"Fatima A." },
];
const DAMAGE_REPORTS = [
  { id:"DR001", vehicle:"BMW X5 2023",            plate:"D-67890", booking:"RF-D4E5F6", customer:"Sarah Johnson", type:"scratch",    severity:"minor",    description:"Scratch on rear bumper, approximately 15cm. Customer denies responsibility.", repairStatus:"in_progress", estimatedCost:800,  reportedAt:"2025-01-18", reportedBy:"Ahmed K." },
  { id:"DR002", vehicle:"Toyota Land Cruiser 2024",plate:"D-11223", booking:null,        customer:null,            type:"mechanical", severity:"major",    description:"Engine light activated. Diagnostic shows fuel injector fault. Vehicle grounded pending repair.", repairStatus:"pending",     estimatedCost:4500, reportedAt:"2025-01-14", reportedBy:"Workshop" },
  { id:"DR003", vehicle:"Toyota Camry 2023",       plate:"D-12345", booking:"RF-G7H8I9", customer:"Priya Sharma", type:"dent",       severity:"moderate", description:"Dent on driver side door, consistent with parking collision.", repairStatus:"completed",   estimatedCost:1200, actualCost:1100, reportedAt:"2025-01-08", reportedBy:"Fatima A." },
];
const NOTIFS_SEED = [
  { id:"N001", type:"warning", title:"Insurance Expiring Soon",  message:"Toyota Land Cruiser (D-11223) insurance expires in 15 days.", time:"2h ago", read:false },
  { id:"N002", type:"info",    title:"New Booking Created",      message:"Booking RF-P7Q8R9 created for Mohammed Al Rashidi.",          time:"4h ago", read:false },
  { id:"N003", type:"success", title:"Deposit Released",         message:"AED 6,000 deposit for booking RF-G7H8I9 released.",           time:"1d ago", read:true  },
  { id:"N004", type:"error",   title:"Vehicle Breakdown",        message:"Toyota Land Cruiser reported mechanical failure.",             time:"2d ago", read:true  },
  { id:"N005", type:"info",    title:"Booking Completed",        message:"Booking RF-M4N5O6 completed. Kia Sportage returned.",         time:"3d ago", read:true  },
  { id:"N006", type:"warning", title:"Overdue Return",           message:"BMW X5 (RF-D4E5F6) — return was due yesterday.",              time:"5h ago", read:false },
];
const CHART_UTILIZATION = [
  { month:"Aug", rented:62, available:28 }, { month:"Sep", rented:71, available:21 },
  { month:"Oct", rented:68, available:25 }, { month:"Nov", rented:75, available:18 },
  { month:"Dec", rented:82, available:12 }, { month:"Jan", rented:78, available:16 },
];
const CHART_BOOKINGS = [
  { week:"W1 Dec", bookings:18 }, { week:"W2 Dec", bookings:24 },
  { week:"W3 Dec", bookings:29 }, { week:"W4 Dec", bookings:22 },
  { week:"W1 Jan", bookings:31 }, { week:"W2 Jan", bookings:27 },
];
const CHART_REVENUE = [
  { month:"Aug", revenue:128000 }, { month:"Sep", revenue:144000 },
  { month:"Oct", revenue:138000 }, { month:"Nov", revenue:162000 },
  { month:"Dec", revenue:189000 }, { month:"Jan", revenue:171000 },
];
const CHART_CATEGORY = [
  { name:"Economy", value:22, color:C.blue },
  { name:"Standard",value:35, color:C.violet },
  { name:"SUV",     value:28, color:C.green },
  { name:"Luxury",  value:15, color:C.amber },
];

/* ─────────────────────────────────────────────────────────────
   HOOKS
───────────────────────────────────────────────────────────── */
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 640 : false
  );
  useEffect(() => {
    const fn = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return isMobile;
};

/* ─────────────────────────────────────────────────────────────
   BADGE
───────────────────────────────────────────────────────────── */
const statusTheme = {
  available:   { dot: C.green,  bg: "rgba(34,197,94,0.08)",   text: "#4ade80", border: "rgba(34,197,94,0.15)"  },
  rented:      { dot: C.blue,   bg: "rgba(59,130,246,0.08)",  text: "#60a5fa", border: "rgba(59,130,246,0.15)" },
  reserved:    { dot: C.violet, bg: "rgba(99,102,241,0.08)",  text: "#a5b4fc", border: "rgba(99,102,241,0.15)" },
  maintenance: { dot: C.amber,  bg: "rgba(245,158,11,0.08)",  text: "#fbbf24", border: "rgba(245,158,11,0.15)" },
  inactive:    { dot: C.t3,     bg: "rgba(71,85,105,0.08)",   text: C.t3,      border: "rgba(71,85,105,0.15)"  },
  active:      { dot: C.blue,   bg: "rgba(59,130,246,0.08)",  text: "#60a5fa", border: "rgba(59,130,246,0.15)" },
  completed:   { dot: C.green,  bg: "rgba(34,197,94,0.08)",   text: "#4ade80", border: "rgba(34,197,94,0.15)"  },
  cancelled:   { dot: C.red,    bg: "rgba(239,68,68,0.08)",   text: "#f87171", border: "rgba(239,68,68,0.15)"  },
  held:        { dot: C.amber,  bg: "rgba(245,158,11,0.08)",  text: "#fbbf24", border: "rgba(245,158,11,0.15)" },
  released:    { dot: C.green,  bg: "rgba(34,197,94,0.08)",   text: "#4ade80", border: "rgba(34,197,94,0.15)"  },
  pending:     { dot: C.t3,     bg: "rgba(71,85,105,0.08)",   text: C.t3,      border: "rgba(71,85,105,0.15)"  },
  claimed:     { dot: C.red,    bg: "rgba(239,68,68,0.08)",   text: "#f87171", border: "rgba(239,68,68,0.15)"  },
  in_progress: { dot: C.blue,   bg: "rgba(59,130,246,0.08)",  text: "#60a5fa", border: "rgba(59,130,246,0.15)" },
  vip:         { dot: C.amber,  bg: "rgba(245,158,11,0.08)",  text: "#fbbf24", border: "rgba(245,158,11,0.15)" },
  blacklisted: { dot: C.red,    bg: "rgba(239,68,68,0.08)",   text: "#f87171", border: "rgba(239,68,68,0.15)"  },
  minor:       { dot: C.green,  bg: "rgba(34,197,94,0.08)",   text: "#4ade80", border: "rgba(34,197,94,0.15)"  },
  moderate:    { dot: C.amber,  bg: "rgba(245,158,11,0.08)",  text: "#fbbf24", border: "rgba(245,158,11,0.15)" },
  major:       { dot: C.red,    bg: "rgba(239,68,68,0.08)",   text: "#f87171", border: "rgba(239,68,68,0.15)"  },
};

const Badge = ({ status, label }) => {
  const t = statusTheme[status] || statusTheme.inactive;
  return (
    <span className="badge" style={{ background: t.bg, color: t.text, borderColor: t.border }}>
      <span className="badge-dot" style={{ background: t.dot }}/>
      {label || status?.replace(/_/g, " ")}
    </span>
  );
};

/* ─────────────────────────────────────────────────────────────
   SHARED FORM COMPONENTS
───────────────────────────────────────────────────────────── */
const Label = ({ children }) => (
  <label style={{ display:"block", fontSize:12, fontWeight:500, color:C.t2, marginBottom:5 }}>{children}</label>
);
const Field = ({ label, children }) => (
  <div>{label && <Label>{label}</Label>}{children}</div>
);
const Input = ({ label, ...p }) => (
  <Field label={label}><input className="rf-input" {...p}/></Field>
);
const Select = ({ label, options, ...p }) => (
  <Field label={label}>
    <select className="rf-input" style={{ cursor:"pointer" }} {...p}>
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  </Field>
);
const Textarea = ({ label, ...p }) => (
  <Field label={label}>
    <textarea className="rf-input" style={{ resize:"vertical", minHeight:80 }} {...p}/>
  </Field>
);

/* ─────────────────────────────────────────────────────────────
   MODAL
───────────────────────────────────────────────────────────── */
const Modal = ({ open, onClose, title, children, maxW = 480 }) => {
  if (!open) return null;
  return (
    <div className="modal-overlay anim-fade-in" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box anim-scale-in" style={{ maxWidth: maxW }}>
        <div className="modal-header">
          <span style={{ fontSize:16, fontWeight:600, color:C.t1 }}>{title}</span>
          <button className="btn btn-ghost btn-icon" onClick={onClose}><X size={16}/></button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
};

const ModalFooter = ({ onCancel, onConfirm, confirmLabel="Save", confirmClass="btn-primary", confirmIcon }) => (
  <div style={{ display:"flex", justifyContent:"flex-end", gap:8, paddingTop:20 }}>
    <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
    <button className={`btn ${confirmClass}`} onClick={onConfirm}>
      {confirmIcon}{confirmLabel}
    </button>
  </div>
);

/* ─────────────────────────────────────────────────────────────
   STAT CARD
───────────────────────────────────────────────────────────── */
const StatCard = ({ icon: Icon, label, value, sub, accent = C.blue, glow = "blue", trend }) => (
  <div className={`card glow-${glow}`} style={{ padding:20 }}>
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16 }}>
      <div style={{ width:36, height:36, borderRadius:8, background:`${accent}15`, color:accent, display:"flex", alignItems:"center", justifyContent:"center" }}>
        <Icon size={17}/>
      </div>
      {trend != null && (
        <span style={{ display:"flex", alignItems:"center", gap:3, fontSize:12, fontWeight:500, color: trend >= 0 ? C.green : C.red }}>
          {trend >= 0 ? <TrendingUp size={11}/> : <TrendingDown size={11}/>}{Math.abs(trend)}%
        </span>
      )}
    </div>
    <div style={{ fontSize:24, fontWeight:700, color:C.t1, letterSpacing:"-0.5px", lineHeight:1 }}>{value}</div>
    <div style={{ fontSize:13, color:C.t2, marginTop:6 }}>{label}</div>
    {sub && <div style={{ fontSize:12, color:C.t3, marginTop:2 }}>{sub}</div>}
  </div>
);

/* ─────────────────────────────────────────────────────────────
   CHART TOOLTIP
───────────────────────────────────────────────────────────── */
const Tip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:"#080f1e", border:`1px solid ${C.border2}`, borderRadius:8, padding:"10px 14px", fontSize:12, boxShadow:"0 8px 24px rgba(0,0,0,0.4)" }}>
      <p style={{ color:C.t2, marginBottom:4, fontWeight:500 }}>{label}</p>
      {payload.map((p,i) => (
        <p key={i} style={{ color:p.color, fontWeight:600 }}>{p.name}: {p.value > 999 ? `AED ${p.value.toLocaleString()}` : p.value}</p>
      ))}
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   ICON ACTION BUTTON
───────────────────────────────────────────────────────────── */
const IconBtn = ({ icon: Icon, onClick, hoverColor = C.blue, title }) => (
  <button title={title} onClick={onClick}
    className="btn btn-ghost btn-icon"
    onMouseEnter={e => { e.currentTarget.style.color = hoverColor; e.currentTarget.style.background = `${hoverColor}12`; }}
    onMouseLeave={e => { e.currentTarget.style.color = ""; e.currentTarget.style.background = ""; }}>
    <Icon size={14}/>
  </button>
);

/* ─────────────────────────────────────────────────────────────
   KV ROW (detail modals)
───────────────────────────────────────────────────────────── */
const KV = ({ label, value }) => (
  <div className="kv-row">
    <span style={{ fontSize:13, color:C.t3 }}>{label}</span>
    <span style={{ fontSize:13, fontWeight:500, color:C.t1 }}>{value}</span>
  </div>
);

const fmt = n => `AED ${(n || 0).toLocaleString()}`;

/* ─────────────────────────────────────────────────────────────
   SECTION HEADER
───────────────────────────────────────────────────────────── */
const SH = ({ title, action }) => (
  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
    <span style={{ fontSize:15, fontWeight:600, color:C.t1 }}>{title}</span>
    {action}
  </div>
);

/* ─────────────────────────────────────────────────────────────
   SEARCH + FILTER BAR
───────────────────────────────────────────────────────────── */
const SearchBar = ({ value, onChange, placeholder = "Search…", children }) => (
  <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:16 }}>
    <div style={{ position:"relative", flex:"1 1 200px", minWidth:0 }}>
      <Search size={14} style={{ position:"absolute", left:11, top:"50%", transform:"translateY(-50%)", color:C.t3, pointerEvents:"none" }}/>
      <input className="rf-input" placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)}
        style={{ paddingLeft:34 }}/>
    </div>
    {children}
  </div>
);

/* ─────────────────────────────────────────────────────────────
   MINI STATS ROW
───────────────────────────────────────────────────────────── */
const MiniStats = ({ stats }) => (
  <div style={{ display:"grid", gridTemplateColumns:`repeat(${stats.length}, 1fr)`, gap:8, marginBottom:16 }}>
    {stats.map(s => (
      <div key={s.label} className="card" style={{ padding:"12px 14px", textAlign:"center" }}>
        <div style={{ fontSize:20, fontWeight:700, color:s.color || C.t1, letterSpacing:"-0.5px" }}>{s.value}</div>
        <div style={{ fontSize:12, color:C.t3, marginTop:3 }}>{s.label}</div>
      </div>
    ))}
  </div>
);

/* ─────────────────────────────────────────────────────────────
   SIDEBAR CONTENT (shared between desktop + drawer)
───────────────────────────────────────────────────────────── */
const NAV_ITEMS = [
  { id:"dashboard",    icon:LayoutDashboard, label:"Dashboard" },
  { id:"fleet",        icon:Car,             label:"Fleet" },
  { id:"bookings",     icon:CalendarDays,    label:"Bookings" },
  { id:"customers",    icon:Users,           label:"Customers" },
  { id:"deposits",     icon:Banknote,        label:"Deposits" },
  { id:"damage",       icon:Wrench,          label:"Damage Reports" },
  { id:"analytics",    icon:BarChart3,       label:"Analytics" },
  { id:"notifications",icon:Bell,            label:"Notifications" },
  { id:"settings",     icon:Settings,        label:"Settings" },
];

const SidebarContent = ({ page, setPage, unread, onClose }) => (
  <>
    {/* Logo */}
    <div style={{ padding:"18px 20px 14px", borderBottom:`1px solid ${C.border}`, display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0 }}>
      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
        <div style={{ width:32, height:32, borderRadius:8, background:`linear-gradient(135deg, ${C.blue}, ${C.violet})`, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:`0 0 12px rgba(59,130,246,0.3)` }}>
          <Car size={15} color="#fff"/>
        </div>
        <div>
          <div style={{ fontSize:15, fontWeight:700, color:C.t1, letterSpacing:"-0.3px" }}>RentFleet</div>
          <div style={{ fontSize:11, color:C.t3, marginTop:1 }}>UAE Fleet Management</div>
        </div>
      </div>
      {onClose && (
        <button className="btn btn-ghost btn-icon" onClick={onClose} style={{ flexShrink:0 }}><X size={15}/></button>
      )}
    </div>

    {/* Navigation */}
    <nav style={{ flex:1, padding:"10px 12px", overflowY:"auto" }}>
      <p style={{ fontSize:10, fontWeight:600, color:C.t3, textTransform:"uppercase", letterSpacing:"0.8px", padding:"4px 12px 8px" }}>Menu</p>
      {NAV_ITEMS.map(({ id, icon: Icon, label }) => (
        <button key={id} className={`nav-item ${page === id ? "active" : ""}`}
          onClick={() => { setPage(id); onClose?.(); }}>
          <div style={{ position:"relative", flexShrink:0 }}>
            <Icon size={16}/>
            {id === "notifications" && unread > 0 && (
              <span style={{ position:"absolute", top:-4, right:-5, width:14, height:14, borderRadius:"50%", background:C.red, color:"#fff", fontSize:8, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center", border:`2px solid ${C.bg}` }}>{unread}</span>
            )}
          </div>
          <span>{label}</span>
        </button>
      ))}
    </nav>

    {/* User */}
    <div style={{ padding:"12px 16px", borderTop:`1px solid ${C.border}`, flexShrink:0 }}>
      <div style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 12px", borderRadius:8, background:C.surf2 }}>
        <div style={{ width:32, height:32, borderRadius:8, background:`linear-gradient(135deg, #6366F1, #8B5CF6)`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
          <span style={{ color:"#fff", fontSize:11, fontWeight:700 }}>AK</span>
        </div>
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ fontSize:13, fontWeight:600, color:C.t1 }}>Ahmed K.</div>
          <div style={{ fontSize:11, color:C.t3 }}>Fleet Manager</div>
        </div>
        <div style={{ width:6, height:6, borderRadius:"50%", background:C.green, flexShrink:0 }}/>
      </div>
    </div>
  </>
);

/* ─────────────────────────────────────────────────────────────
   TOP NAVIGATION BAR
───────────────────────────────────────────────────────────── */
const TopBar = ({ title, subtitle, onMenu, setPage, unread }) => (
  <header style={{ background:"rgba(2,6,23,0.9)", backdropFilter:"blur(16px)", WebkitBackdropFilter:"blur(16px)", borderBottom:`1px solid ${C.border}`, padding:"0 16px", height:56, display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:50, flexShrink:0 }}>
    <div style={{ display:"flex", alignItems:"center", gap:12 }}>
      <button className="btn btn-ghost btn-icon" onClick={onMenu}><Menu size={18}/></button>
      <div>
        <div style={{ fontSize:15, fontWeight:600, color:C.t1, lineHeight:1.2 }}>{title}</div>
        {subtitle && <div style={{ fontSize:12, color:C.t3, marginTop:1 }}>{subtitle}</div>}
      </div>
    </div>
    <div style={{ display:"flex", alignItems:"center", gap:6 }}>
      <button className="btn btn-ghost btn-icon" onClick={() => setPage("notifications")} style={{ position:"relative" }}>
        <Bell size={17}/>
        {unread > 0 && <span style={{ position:"absolute", top:6, right:6, width:7, height:7, borderRadius:"50%", background:C.red, border:`2px solid ${C.bg}` }}/>}
      </button>
      <div style={{ width:32, height:32, borderRadius:8, background:`linear-gradient(135deg, #6366F1, #8B5CF6)`, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
        <span style={{ color:"#fff", fontSize:11, fontWeight:700 }}>AK</span>
      </div>
    </div>
  </header>
);

/* ─────────────────────────────────────────────────────────────
   LANDING PAGE
───────────────────────────────────────────────────────────── */
const LandingPage = ({ onLogin }) => {
  const features = [
    { icon:Car,         title:"Fleet Visibility",  desc:"Real-time status for every vehicle. No more WhatsApp chaos." },
    { icon:CalendarDays,title:"Booking Engine",    desc:"Conflict-free reservations with instant availability checks." },
    { icon:Banknote,    title:"Deposit Tracking",  desc:"Full lifecycle management from receipt to release." },
    { icon:Wrench,      title:"Damage Reports",    desc:"Photo-backed incident logs with repair tracking." },
    { icon:BarChart3,   title:"Analytics",         desc:"Revenue, utilization, and performance at a glance." },
    { icon:Shield,      title:"UAE-ready",         desc:"Multi-branch, role-based, VAT-compliant." },
  ];
  return (
    <div className="page-bg" style={{ minHeight:"100vh" }}>
      {/* Nav */}
      <nav style={{ maxWidth:1100, margin:"0 auto", padding:"0 20px", height:60, display:"flex", alignItems:"center", justifyContent:"space-between", borderBottom:`1px solid ${C.border}` }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:30, height:30, borderRadius:8, background:`linear-gradient(135deg, ${C.blue}, ${C.violet})`, display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Car size={14} color="#fff"/>
          </div>
          <span style={{ fontSize:15, fontWeight:700, color:C.t1 }}>RentFleet</span>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          <button className="btn btn-ghost btn-sm" onClick={onLogin}>Sign in</button>
          <button className="btn btn-primary btn-sm" onClick={onLogin}><Plus size={13}/>Free Trial</button>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ maxWidth:860, margin:"0 auto", padding:"80px 20px 64px", textAlign:"center" }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:6, background:"rgba(59,130,246,0.1)", border:`1px solid rgba(59,130,246,0.2)`, color:C.blue, fontSize:12, fontWeight:500, padding:"4px 12px", borderRadius:99, marginBottom:24 }}>
          <Zap size={11}/>Available across UAE, KSA & Qatar
        </div>
        <h1 style={{ fontSize:"clamp(28px,5vw,54px)", fontWeight:700, letterSpacing:"-1px", lineHeight:1.15, color:C.t1, marginBottom:16 }}>
          The Operating System<br/>
          <span style={{ background:`linear-gradient(90deg, ${C.blue}, ${C.violet})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>for UAE Car Rentals</span>
        </h1>
        <p style={{ fontSize:16, color:C.t2, maxWidth:480, margin:"0 auto 32px", lineHeight:1.7 }}>
          Replace WhatsApp groups and Excel sheets with a single platform built for fleet operators.
        </p>
        <div style={{ display:"flex", gap:10, justifyContent:"center", flexWrap:"wrap" }}>
          <button className="btn btn-primary" style={{ height:44, padding:"0 24px", fontSize:15 }} onClick={onLogin}>Start free trial <ArrowRight size={15}/></button>
          <button className="btn btn-secondary" style={{ height:44, padding:"0 24px", fontSize:15 }} onClick={onLogin}><Eye size={15}/>Live demo</button>
        </div>
        <p style={{ fontSize:12, color:C.t3, marginTop:12 }}>No credit card · Ready in 45 minutes</p>
      </div>

      {/* Features */}
      <div style={{ maxWidth:1060, margin:"0 auto", padding:"0 20px 80px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:12 }}>
          {features.map(({ icon:Icon, title, desc }) => (
            <div key={title} className="card" style={{ padding:20 }}>
              <div style={{ width:36, height:36, borderRadius:8, background:`${C.blue}12`, color:C.blue, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:14 }}>
                <Icon size={17}/>
              </div>
              <div style={{ fontSize:14, fontWeight:600, color:C.t1, marginBottom:6 }}>{title}</div>
              <div style={{ fontSize:13, color:C.t2, lineHeight:1.6 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   AUTH PAGE
───────────────────────────────────────────────────────────── */
const AuthPage = ({ onAuth }) => {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ email:"demo@rentfleet.ae", password:"demo1234", name:"", company:"" });
  const f = k => e => setForm({ ...form, [k]: e.target.value });
  return (
    <div className="page-bg" style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}>
      <div style={{ width:"100%", maxWidth:380 }}>
        <div style={{ textAlign:"center", marginBottom:28 }}>
          <div style={{ width:44, height:44, borderRadius:12, background:`linear-gradient(135deg, ${C.blue}, ${C.violet})`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 14px", boxShadow:`0 0 20px rgba(59,130,246,0.3)` }}>
            <Car size={20} color="#fff"/>
          </div>
          <div style={{ fontSize:20, fontWeight:700, color:C.t1 }}>RentFleet</div>
          <div style={{ fontSize:13, color:C.t3, marginTop:4 }}>{mode === "login" ? "Sign in to your dashboard" : "Create your account"}</div>
        </div>
        <div className="card" style={{ padding:24 }}>
          <div style={{ display:"flex", background:C.surf2, borderRadius:8, padding:3, marginBottom:20, border:`1px solid ${C.border}` }}>
            {["login","signup"].map(m => (
              <button key={m} onClick={() => setMode(m)}
                style={{ flex:1, padding:"7px 0", borderRadius:6, fontSize:13, fontWeight:500, border:"none", cursor:"pointer", transition:"all 0.15s", background: mode===m ? C.border2 : "transparent", color: mode===m ? C.t1 : C.t3, fontFamily:"inherit" }}>
                {m === "login" ? "Sign In" : "Sign Up"}
              </button>
            ))}
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {mode === "signup" && <>
              <Input label="Full Name" placeholder="Ahmed Al Mansoori" value={form.name} onChange={f("name")}/>
              <Input label="Company Name" placeholder="AlSaif Car Rental" value={form.company} onChange={f("company")}/>
            </>}
            <Input label="Email Address" type="email" placeholder="you@company.ae" value={form.email} onChange={f("email")}/>
            <Input label="Password" type="password" placeholder="••••••••" value={form.password} onChange={f("password")}/>
          </div>
          <button className="btn btn-primary" style={{ width:"100%", marginTop:16, height:42, fontSize:14 }} onClick={onAuth}>
            {mode === "login" ? "Sign In" : "Create Account"}<ArrowRight size={14}/>
          </button>
          {mode === "login" && (
            <p style={{ textAlign:"center", fontSize:12, color:C.t3, marginTop:10 }}>Demo credentials pre-filled</p>
          )}
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   ONBOARDING
───────────────────────────────────────────────────────────── */
const OnboardingPage = ({ onDone }) => {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ company:"AlSaif Car Rental LLC", city:"Dubai", license:"TL-2024-001", branch:"Main Branch", staff:"Ahmed K.", vehicles:"10-50" });
  const steps = ["Company Setup", "First Branch", "Fleet Size"];
  const set = k => e => setData({ ...data, [k]: e.target.value });
  return (
    <div className="page-bg" style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}>
      <div style={{ width:"100%", maxWidth:440 }}>
        {/* Progress */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:6, marginBottom:28 }}>
          {steps.map((s, i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:6 }}>
              <div style={{ width:30, height:30, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:600, border:`1px solid ${i <= step ? C.blue : C.border}`, background: i < step ? C.blue : "transparent", color: i < step ? "#fff" : i === step ? C.blue : C.t3 }}>
                {i < step ? <Check size={13}/> : i + 1}
              </div>
              {i < steps.length - 1 && <div style={{ width:28, height:1, background: i < step ? C.blue : C.border }}/>}
            </div>
          ))}
        </div>
        <div className="card" style={{ padding:24 }}>
          <div style={{ fontSize:18, fontWeight:700, color:C.t1, marginBottom:4 }}>{steps[step]}</div>
          <div style={{ fontSize:13, color:C.t3, marginBottom:20 }}>Step {step + 1} of {steps.length}</div>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {step === 0 && <>
              <Input label="Company Name" value={data.company} onChange={set("company")}/>
              <Input label="Trade License" value={data.license} onChange={set("license")}/>
              <Select label="City" options={["Dubai","Abu Dhabi","Sharjah"].map(c=>({value:c,label:c}))} value={data.city} onChange={set("city")}/>
            </>}
            {step === 1 && <>
              <Input label="Branch Name" value={data.branch} onChange={set("branch")}/>
              <Input label="Address" placeholder="Sheikh Zayed Road, Dubai"/>
              <Input label="First Staff Member" value={data.staff} onChange={set("staff")}/>
            </>}
            {step === 2 && <>
              <Select label="Fleet Size" options={["<10","10-50","50-150","150+"].map(v=>({value:v,label:v+" vehicles"}))} value={data.vehicles} onChange={set("vehicles")}/>
              <div style={{ background:`${C.blue}08`, border:`1px solid ${C.blue}20`, borderRadius:8, padding:"12px 14px" }}>
                <p style={{ fontSize:13, color:C.blue, fontWeight:500, marginBottom:4 }}>🎉 You're almost ready!</p>
                <p style={{ fontSize:12, color:C.t2, lineHeight:1.6 }}>Your workspace is set up. You can add vehicles from the Fleet page.</p>
              </div>
            </>}
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", marginTop:24 }}>
            <button className="btn btn-ghost btn-sm" onClick={() => step > 0 && setStep(s => s - 1)} style={{ visibility: step === 0 ? "hidden" : "visible" }}>
              <ChevronLeft size={14}/>Back
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => step < steps.length - 1 ? setStep(s => s + 1) : onDone()}>
              {step < steps.length - 1 ? <>Next<ChevronRight size={14}/></> : <>Go to Dashboard<ArrowRight size={14}/></>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   DASHBOARD
───────────────────────────────────────────────────────────── */
const Dashboard = () => {
  const available = VEHICLES.filter(v => v.status === "available").length;
  const rented    = VEHICLES.filter(v => v.status === "rented").length;
  const active    = BOOKINGS.filter(b => b.status === "active").length;
  const held      = DEPOSITS.filter(d => d.status === "held").reduce((s, d) => s + d.amount, 0);
  return (
    <div className="anim-fade-up" style={{ padding:"20px 16px" }}>
      {/* ── 2-col on mobile, 4-col on lg ── */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(2, 1fr)", gap:10, marginBottom:12 }}>
        <StatCard icon={Car}          label="Total Fleet"     value={VEHICLES.length} sub="All branches"          accent={C.blue}   glow="blue"   trend={8}/>
        <StatCard icon={CheckCircle2} label="Available"       value={available}        sub={`${rented} rented`}    accent={C.green}  glow="green"/>
        <StatCard icon={CalendarDays} label="Active Bookings" value={active}           sub="Live rentals"          accent={C.violet} glow="violet" trend={12}/>
        <StatCard icon={DollarSign}   label="Revenue (Jan)"   value="AED 171K"         sub="Monthly total"         accent={C.amber}  glow="amber"  trend={-9}/>
      </div>

      {/* Alert */}
      <div style={{ display:"flex", alignItems:"flex-start", gap:10, padding:"12px 14px", background:"rgba(245,158,11,0.06)", border:`1px solid rgba(245,158,11,0.18)`, borderRadius:10, marginBottom:16 }}>
        <AlertTriangle size={14} color={C.amber} style={{ marginTop:1, flexShrink:0 }}/>
        <span style={{ fontSize:13, color:C.t2, lineHeight:1.5 }}>
          <strong style={{ color:C.amber, fontWeight:600 }}>Pending: </strong>
          {DEPOSITS.filter(d => d.status === "held").length} deposits totalling <strong style={{ color:C.t1 }}>{fmt(held)}</strong>
        </span>
      </div>

      {/* Charts — stack on mobile */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))", gap:12, marginBottom:16 }}>
        <div className="card" style={{ padding:18 }}>
          <SH title="Fleet Utilization"/>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={CHART_UTILIZATION} margin={{top:4,right:2,bottom:0,left:-22}}>
              <defs>
                <linearGradient id="gR" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={C.blue} stopOpacity={0.25}/>
                  <stop offset="100%" stopColor={C.blue} stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="gA" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={C.green} stopOpacity={0.2}/>
                  <stop offset="100%" stopColor={C.green} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border}/>
              <XAxis dataKey="month" tick={{fill:C.t3,fontSize:10}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:C.t3,fontSize:10}} axisLine={false} tickLine={false} unit="%"/>
              <Tooltip content={<Tip/>}/>
              <Area type="monotone" dataKey="rented"    name="Rented %"    stroke={C.blue}  fill="url(#gR)" strokeWidth={2}/>
              <Area type="monotone" dataKey="available" name="Available %" stroke={C.green} fill="url(#gA)" strokeWidth={2}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card" style={{ padding:18 }}>
          <SH title="Booking Trends"/>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={CHART_BOOKINGS} margin={{top:4,right:2,bottom:0,left:-22}}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border}/>
              <XAxis dataKey="week" tick={{fill:C.t3,fontSize:10}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:C.t3,fontSize:10}} axisLine={false} tickLine={false}/>
              <Tooltip content={<Tip/>}/>
              <Bar dataKey="bookings" name="Bookings" fill={C.violet} radius={[4,4,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent bookings — card list, always readable */}
      <div className="card">
        <div style={{ padding:"14px 16px 10px", borderBottom:`1px solid ${C.border}`, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontSize:14, fontWeight:600, color:C.t1 }}>Recent Bookings</span>
          <span style={{ fontSize:12, color:C.t3 }}>Jan 2025</span>
        </div>
        <div style={{ padding:"8px 12px 12px" }}>
          {BOOKINGS.slice(0, 5).map(b => (
            <div key={b.id} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"10px 4px", borderBottom:`1px solid ${C.border}` }}>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
                  <span style={{ fontSize:13, fontWeight:500, color:C.blue }}>{b.ref}</span>
                  <Badge status={b.status}/>
                </div>
                <div style={{ fontSize:12, color:C.t2, marginTop:3 }}>{b.customer} · {b.vehicle}</div>
                <div style={{ fontSize:11, color:C.t3, marginTop:1 }}>{b.start} → {b.end}</div>
              </div>
              <div style={{ fontSize:13, fontWeight:600, color:C.t1, marginLeft:12, flexShrink:0 }}>{fmt(b.amount)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   FLEET MANAGEMENT
   Mobile: card list  |  Desktop: table
───────────────────────────────────────────────────────────── */
const FleetPage = () => {
  const isMobile = useIsMobile();
  const [vehicles, setVehicles] = useState(VEHICLES);
  const [search, setSearch]     = useState("");
  const [filter, setFilter]     = useState("all");
  const [modal, setModal]       = useState(null);
  const [sel, setSel]           = useState(null);
  const [delTarget, setDel]     = useState(null);
  const blank = { make:"", model:"", plate:"", category:"economy", status:"available", location:"Dubai Main", dailyRate:"" };
  const [form, setForm]         = useState(blank);
  const f = k => e => setForm({ ...form, [k]: e.target.value });

  const shown = vehicles.filter(v => {
    const ms = !search || `${v.make} ${v.model} ${v.plate}`.toLowerCase().includes(search.toLowerCase());
    const mf = filter === "all" || v.status === filter;
    return ms && mf;
  });

  const openAdd  = () => { setForm(blank); setModal("add"); };
  const openEdit = v => { setSel(v); setForm({ ...v }); setModal("edit"); };
  const openView = v => { setSel(v); setModal("view"); };

  const saveAdd  = () => {
    if (!form.make || !form.plate) return;
    setVehicles([...vehicles, { ...form, id:"V"+Date.now(), mileage:0, dailyRate:+form.dailyRate||200, insurance:"-" }]);
    setModal(null);
  };
  const saveEdit = () => {
    setVehicles(vehicles.map(v => v.id === sel.id ? { ...v, ...form, dailyRate:+form.dailyRate||v.dailyRate } : v));
    setModal(null);
  };
  const doDelete = () => { setVehicles(vehicles.filter(v => v.id !== delTarget.id)); setDel(null); };

  const catOpts = ["economy","standard","suv","luxury","van"].map(v => ({ value:v, label:v.charAt(0).toUpperCase()+v.slice(1) }));
  const locOpts = ["Dubai Main","Abu Dhabi","Sharjah"].map(v => ({ value:v, label:v }));
  const stOpts  = ["available","maintenance","inactive"].map(v => ({ value:v, label:v.charAt(0).toUpperCase()+v.slice(1) }));

  const VForm = () => (
    <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
        <Input label="Make" placeholder="Toyota" value={form.make} onChange={f("make")}/>
        <Input label="Model" placeholder="Camry 2024" value={form.model} onChange={f("model")}/>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
        <Input label="Plate" placeholder="D-12345" value={form.plate} onChange={f("plate")}/>
        <Input label="Daily Rate (AED)" type="number" value={form.dailyRate} onChange={f("dailyRate")}/>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
        <Select label="Category" options={catOpts} value={form.category} onChange={f("category")}/>
        <Select label="Location"  options={locOpts} value={form.location}  onChange={f("location")}/>
      </div>
      {modal === "edit" && <Select label="Status" options={stOpts} value={form.status} onChange={f("status")}/>}
    </div>
  );

  return (
    <div className="anim-fade-up" style={{ padding:"20px 16px" }}>
      <MiniStats stats={[
        { label:"Total",       value:vehicles.length,                                            color:C.t1 },
        { label:"Available",   value:vehicles.filter(v=>v.status==="available").length,           color:C.green },
        { label:"Rented",      value:vehicles.filter(v=>v.status==="rented").length,              color:C.blue },
        { label:"Maintenance", value:vehicles.filter(v=>v.status==="maintenance").length,         color:C.amber },
      ]}/>

      <SearchBar value={search} onChange={setSearch} placeholder="Search make, plate…">
        <select className="rf-input" value={filter} onChange={e => setFilter(e.target.value)} style={{ cursor:"pointer", flex:"0 0 auto", width:140 }}>
          {["all","available","rented","reserved","maintenance"].map(s => (
            <option key={s} value={s}>{s === "all" ? "All Status" : s.charAt(0).toUpperCase()+s.slice(1)}</option>
          ))}
        </select>
        <button className="btn btn-primary btn-sm" onClick={openAdd}><Plus size={13}/>Add Vehicle</button>
      </SearchBar>

      {/* ── Mobile card list ── */}
      {isMobile ? (
        <div>
          {shown.map(v => (
            <div key={v.id} className="mobile-card">
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
                <div>
                  <div style={{ fontSize:14, fontWeight:600, color:C.t1 }}>{v.make} {v.model}</div>
                  <div style={{ fontSize:12, color:C.blue, fontFamily:"monospace", marginTop:2 }}>{v.plate}</div>
                </div>
                <Badge status={v.status}/>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6, marginBottom:10 }}>
                <div style={{ fontSize:12, color:C.t3 }}>Category <span style={{ color:C.t2, display:"block", textTransform:"capitalize" }}>{v.category}</span></div>
                <div style={{ fontSize:12, color:C.t3 }}>Rate <span style={{ color:C.t1, fontWeight:600, display:"block" }}>AED {v.dailyRate}/day</span></div>
                <div style={{ fontSize:12, color:C.t3 }}>Location <span style={{ color:C.t2, display:"block" }}>{v.location}</span></div>
                <div style={{ fontSize:12, color:C.t3 }}>Mileage <span style={{ color:C.t2, display:"block" }}>{v.mileage?.toLocaleString()} km</span></div>
              </div>
              <div style={{ display:"flex", gap:6, justifyContent:"flex-end" }}>
                <button className="btn btn-ghost btn-sm" onClick={() => openView(v)}><Eye size={13}/>View</button>
                <button className="btn btn-secondary btn-sm" onClick={() => openEdit(v)}><Edit2 size={13}/>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => setDel(v)}><Trash2 size={13}/></button>
              </div>
            </div>
          ))}
          {!shown.length && <p style={{ textAlign:"center", color:C.t3, padding:"32px 0", fontSize:13 }}>No vehicles found</p>}
        </div>
      ) : (
        /* ── Desktop table ── */
        <div className="card" style={{ overflow:"hidden" }}>
          <div style={{ overflowX:"auto" }}>
            <table className="data-table">
              <thead>
                <tr>{["ID","Vehicle","Plate","Category","Status","Location","Rate","Mileage",""].map(h=>(
                  <th key={h}>{h}</th>
                ))}</tr>
              </thead>
              <tbody>
                {shown.map(v => (
                  <tr key={v.id}>
                    <td style={{ color:C.t3, fontSize:12, fontFamily:"monospace" }}>{v.id}</td>
                    <td>
                      <div style={{ fontSize:13, fontWeight:500, color:C.t1 }}>{v.make}</div>
                      <div style={{ fontSize:12, color:C.t2 }}>{v.model}</div>
                    </td>
                    <td style={{ color:C.blue, fontSize:13, fontFamily:"monospace", fontWeight:500 }}>{v.plate}</td>
                    <td style={{ color:C.t2, fontSize:13, textTransform:"capitalize" }}>{v.category}</td>
                    <td><Badge status={v.status}/></td>
                    <td style={{ fontSize:12, color:C.t2 }}><span style={{ display:"flex", alignItems:"center", gap:4 }}><MapPin size={11}/>{v.location}</span></td>
                    <td style={{ fontSize:13, fontWeight:600, color:C.t1 }}>AED {v.dailyRate}</td>
                    <td style={{ fontSize:12, color:C.t2 }}>{v.mileage?.toLocaleString()} km</td>
                    <td>
                      <div style={{ display:"flex" }}>
                        <IconBtn icon={Eye}    onClick={() => openView(v)} hoverColor={C.blue}   title="View"/>
                        <IconBtn icon={Edit2}  onClick={() => openEdit(v)} hoverColor={C.violet} title="Edit"/>
                        <IconBtn icon={Trash2} onClick={() => setDel(v)}   hoverColor={C.red}    title="Delete"/>
                      </div>
                    </td>
                  </tr>
                ))}
                {!shown.length && <tr><td colSpan={9} style={{ textAlign:"center", color:C.t3, padding:"40px 0" }}>No vehicles found</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal open={modal==="add"}  onClose={() => setModal(null)} title="Add New Vehicle"><VForm/><ModalFooter onCancel={() => setModal(null)} onConfirm={saveAdd} confirmLabel="Add Vehicle" confirmIcon={<Plus size={13}/>}/></Modal>
      <Modal open={modal==="edit"} onClose={() => setModal(null)} title={`Edit — ${sel?.id}`}><VForm/><ModalFooter onCancel={() => setModal(null)} onConfirm={saveEdit} confirmLabel="Save Changes"/></Modal>
      <Modal open={modal==="view"} onClose={() => setModal(null)} title={sel ? `${sel.make} ${sel.model}` : ""}>
        {sel && <><KV label="ID" value={sel.id}/><KV label="Plate" value={sel.plate}/><KV label="Category" value={sel.category}/><KV label="Status" value={<Badge status={sel.status}/>}/><KV label="Daily Rate" value={`AED ${sel.dailyRate}`}/><KV label="Location" value={sel.location}/><KV label="Mileage" value={`${sel.mileage?.toLocaleString()} km`}/><KV label="Insurance" value={sel.insurance}/></>}
      </Modal>
      <Modal open={!!delTarget} onClose={() => setDel(null)} title="Delete Vehicle" maxW={380}>
        <p style={{ fontSize:14, color:C.t2, lineHeight:1.6, marginBottom:20 }}>Remove <strong style={{ color:C.t1 }}>{delTarget?.make} {delTarget?.model}</strong> ({delTarget?.plate})? This cannot be undone.</p>
        <ModalFooter onCancel={() => setDel(null)} onConfirm={doDelete} confirmLabel="Delete" confirmClass="btn-danger" confirmIcon={<Trash2 size={13}/>}/>
      </Modal>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   BOOKINGS
───────────────────────────────────────────────────────────── */
const BookingsPage = () => {
  const isMobile = useIsMobile();
  const [bookings, setBookings] = useState(BOOKINGS);
  const [modal, setModal]       = useState(null);
  const [sel, setSel]           = useState(null);
  const [search, setSearch]     = useState("");
  const [filter, setFilter]     = useState("all");
  const [form, setForm]         = useState({ customerId:"C001", vehicleId:"V001", start:"", end:"", dailyRate:"" });
  const f = k => e => setForm({ ...form, [k]: e.target.value });

  const shown = bookings.filter(b => {
    const ms = !search || `${b.ref} ${b.customer} ${b.vehicle}`.toLowerCase().includes(search.toLowerCase());
    const mf = filter === "all" || b.status === filter;
    return ms && mf;
  });

  const addBooking = () => {
    if (!form.start || !form.end || new Date(form.end) <= new Date(form.start)) return;
    const cust = CUSTOMERS.find(c => c.id === form.customerId);
    const veh  = VEHICLES.find(v => v.id === form.vehicleId);
    const days = Math.ceil((new Date(form.end) - new Date(form.start)) / 86400000) || 1;
    const rate = +form.dailyRate || veh?.dailyRate || 200;
    const ref  = "RF-" + Math.random().toString(36).substr(2, 6).toUpperCase();
    setBookings([{ id:"BK"+Date.now(), ref, customer:cust?.name||"-", customerId:form.customerId, vehicle:`${veh?.make} ${veh?.model}`, vehicleId:form.vehicleId, plate:veh?.plate||"-", start:form.start, end:form.end, status:"reserved", amount:rate*days, paid:0, deposit:0 }, ...bookings]);
    setModal(null);
  };

  const updateStatus = (id, status) => setBookings(bookings.map(b => b.id === id ? { ...b, status } : b));
  const custOpts = CUSTOMERS.map(c => ({ value:c.id, label:c.name }));
  const vehOpts  = VEHICLES.filter(v => v.status === "available").map(v => ({ value:v.id, label:`${v.make} ${v.model} (${v.plate})` }));

  return (
    <div className="anim-fade-up" style={{ padding:"20px 16px" }}>
      <MiniStats stats={[
        { label:"Active",    value:bookings.filter(b=>b.status==="active").length,    color:C.blue },
        { label:"Reserved",  value:bookings.filter(b=>b.status==="reserved").length,  color:C.violet },
        { label:"Completed", value:bookings.filter(b=>b.status==="completed").length, color:C.green },
        { label:"Revenue",   value:"AED "+bookings.reduce((s,b)=>s+b.amount,0).toLocaleString(), color:C.amber },
      ]}/>

      <SearchBar value={search} onChange={setSearch} placeholder="Search ref, customer…">
        <select className="rf-input" value={filter} onChange={e => setFilter(e.target.value)} style={{ cursor:"pointer", flex:"0 0 auto", width:130 }}>
          {["all","active","reserved","completed","cancelled"].map(s => (
            <option key={s} value={s}>{s === "all" ? "All" : s.charAt(0).toUpperCase()+s.slice(1)}</option>
          ))}
        </select>
        <button className="btn btn-primary btn-sm" onClick={() => setModal("add")}><Plus size={13}/>New Booking</button>
      </SearchBar>

      {/* Mobile cards */}
      {isMobile ? (
        <div>
          {shown.map(b => (
            <div key={b.id} className="mobile-card">
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
                <div>
                  <span style={{ fontSize:13, fontWeight:600, color:C.blue }}>{b.ref}</span>
                  <div style={{ fontSize:12, color:C.t2, marginTop:3 }}>{b.customer}</div>
                </div>
                <Badge status={b.status}/>
              </div>
              <div style={{ fontSize:12, color:C.t2, marginBottom:4 }}>{b.vehicle} · <span style={{ fontFamily:"monospace", color:C.t3 }}>{b.plate}</span></div>
              <div style={{ fontSize:12, color:C.t3, marginBottom:10 }}>{b.start} → {b.end}</div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontSize:14, fontWeight:700, color:C.t1 }}>{fmt(b.amount)}</span>
                <div style={{ display:"flex", gap:4 }}>
                  <button className="btn btn-ghost btn-sm" onClick={() => { setSel(b); setModal("view"); }}><Eye size={13}/>View</button>
                  {b.status === "reserved" && <button className="btn btn-success btn-sm" style={{ background:"rgba(34,197,94,0.08)", color:C.green, border:`1px solid rgba(34,197,94,0.15)` }} onClick={() => updateStatus(b.id,"active")}><CheckCircle2 size={13}/>Activate</button>}
                  {b.status === "active"   && <button className="btn btn-secondary btn-sm" onClick={() => updateStatus(b.id,"completed")}><RefreshCw size={13}/>Complete</button>}
                </div>
              </div>
            </div>
          ))}
          {!shown.length && <p style={{ textAlign:"center", color:C.t3, padding:"32px 0", fontSize:13 }}>No bookings found</p>}
        </div>
      ) : (
        <div className="card" style={{ overflow:"hidden" }}>
          <div style={{ overflowX:"auto" }}>
            <table className="data-table">
              <thead><tr>{["Ref","Customer","Vehicle","Dates","Status","Amount",""].map(h=><th key={h}>{h}</th>)}</tr></thead>
              <tbody>
                {shown.map(b => (
                  <tr key={b.id}>
                    <td style={{ color:C.blue, fontWeight:500, fontSize:13 }}>{b.ref}</td>
                    <td style={{ color:C.t1, fontSize:13 }}>{b.customer}</td>
                    <td>
                      <div style={{ fontSize:13, color:C.t1 }}>{b.vehicle}</div>
                      <div style={{ fontSize:11, color:C.t3, fontFamily:"monospace" }}>{b.plate}</div>
                    </td>
                    <td>
                      <div style={{ fontSize:12, color:C.t2 }}>{b.start}</div>
                      <div style={{ fontSize:11, color:C.t3 }}>→ {b.end}</div>
                    </td>
                    <td><Badge status={b.status}/></td>
                    <td style={{ fontSize:13, fontWeight:600, color:C.t1 }}>{fmt(b.amount)}</td>
                    <td>
                      <div style={{ display:"flex" }}>
                        <IconBtn icon={Eye} onClick={() => { setSel(b); setModal("view"); }} hoverColor={C.blue}/>
                        {b.status === "reserved" && <IconBtn icon={CheckCircle2} onClick={() => updateStatus(b.id,"active")}   hoverColor={C.green}/>}
                        {b.status === "active"   && <IconBtn icon={RefreshCw}    onClick={() => updateStatus(b.id,"completed")} hoverColor={C.violet}/>}
                      </div>
                    </td>
                  </tr>
                ))}
                {!shown.length && <tr><td colSpan={7} style={{ textAlign:"center", color:C.t3, padding:"40px 0" }}>No bookings found</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal open={modal==="add"} onClose={() => setModal(null)} title="New Booking">
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          <Select label="Customer" options={custOpts} value={form.customerId} onChange={f("customerId")}/>
          <Select label="Vehicle (available)" options={vehOpts.length ? vehOpts : [{value:"",label:"None available"}]} value={form.vehicleId} onChange={f("vehicleId")}/>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <Input label="Start Date" type="date" value={form.start} onChange={f("start")}/>
            <Input label="End Date"   type="date" value={form.end}   onChange={f("end")}/>
          </div>
          <Input label="Daily Rate (AED)" type="number" placeholder="Auto from vehicle" value={form.dailyRate} onChange={f("dailyRate")}/>
          {form.start && form.end && new Date(form.end) <= new Date(form.start) && (
            <p style={{ fontSize:12, color:C.red, padding:"8px 10px", background:"rgba(239,68,68,0.07)", borderRadius:6 }}>End date must be after start date</p>
          )}
        </div>
        <ModalFooter onCancel={() => setModal(null)} onConfirm={addBooking} confirmLabel="Create Booking" confirmIcon={<Plus size={13}/>}/>
      </Modal>

      <Modal open={modal==="view"} onClose={() => setModal(null)} title={`Booking ${sel?.ref}`}>
        {sel && <><KV label="Ref" value={sel.ref}/><KV label="Customer" value={sel.customer}/><KV label="Vehicle" value={sel.vehicle}/><KV label="Plate" value={sel.plate}/><KV label="Start" value={sel.start}/><KV label="End" value={sel.end}/><KV label="Status" value={<Badge status={sel.status}/>}/><KV label="Amount" value={fmt(sel.amount)}/><KV label="Deposit" value={fmt(sel.deposit)}/></>}
      </Modal>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   CUSTOMERS
───────────────────────────────────────────────────────────── */
const CustomersPage = () => {
  const isMobile = useIsMobile();
  const [customers, setCustomers] = useState(CUSTOMERS);
  const [search, setSearch]       = useState("");
  const [modal, setModal]         = useState(null);
  const [sel, setSel]             = useState(null);
  const blank = { name:"", phone:"", email:"", nationality:"UAE", emiratesId:"", license:"" };
  const [form, setForm]           = useState(blank);
  const f = k => e => setForm({ ...form, [k]: e.target.value });

  const shown = customers.filter(c =>
    !search || `${c.name} ${c.phone} ${c.email} ${c.emiratesId||""}`.toLowerCase().includes(search.toLowerCase())
  );

  const addCustomer = () => {
    if (!form.name || !form.phone) return;
    setCustomers([...customers, { ...form, id:"C"+Date.now(), totalBookings:0, totalSpent:0, status:"active" }]);
    setModal(null);
  };

  const Avatar = ({ name }) => (
    <div style={{ width:32, height:32, borderRadius:8, background:`${C.blue}18`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
      <span style={{ fontSize:12, fontWeight:700, color:C.blue }}>{name?.charAt(0)}</span>
    </div>
  );

  return (
    <div className="anim-fade-up" style={{ padding:"20px 16px" }}>
      <MiniStats stats={[
        { label:"Total",       value:customers.length,                                       color:C.t1 },
        { label:"Active",      value:customers.filter(c=>c.status==="active").length,         color:C.green },
        { label:"VIP",         value:customers.filter(c=>c.status==="vip").length,            color:C.amber },
        { label:"Blacklisted", value:customers.filter(c=>c.status==="blacklisted").length,    color:C.red },
      ]}/>

      <SearchBar value={search} onChange={setSearch} placeholder="Search name, phone, ID…">
        <button className="btn btn-primary btn-sm" onClick={() => { setForm(blank); setModal("add"); }}><Plus size={13}/>Add Customer</button>
      </SearchBar>

      {/* Mobile cards */}
      {isMobile ? (
        <div>
          {shown.map(c => (
            <div key={c.id} className="mobile-card">
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <Avatar name={c.name}/>
                  <div>
                    <div style={{ fontSize:14, fontWeight:600, color:C.t1 }}>{c.name}</div>
                    <div style={{ fontSize:12, color:C.t3, marginTop:1 }}>{c.nationality}</div>
                  </div>
                </div>
                <Badge status={c.status}/>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6, marginBottom:10 }}>
                <div style={{ fontSize:12 }}>
                  <span style={{ color:C.t3, display:"block", marginBottom:1 }}>Phone</span>
                  <span style={{ color:C.t2 }}>{c.phone}</span>
                </div>
                <div style={{ fontSize:12 }}>
                  <span style={{ color:C.t3, display:"block", marginBottom:1 }}>Bookings</span>
                  <span style={{ color:C.t1, fontWeight:600 }}>{c.totalBookings}</span>
                </div>
                <div style={{ fontSize:12 }}>
                  <span style={{ color:C.t3, display:"block", marginBottom:1 }}>ID / Passport</span>
                  <span style={{ color:C.t3, fontFamily:"monospace", fontSize:11 }}>{c.emiratesId||c.passportNo||"—"}</span>
                </div>
                <div style={{ fontSize:12 }}>
                  <span style={{ color:C.t3, display:"block", marginBottom:1 }}>Spent</span>
                  <span style={{ color:C.t1, fontWeight:600 }}>{fmt(c.totalSpent)}</span>
                </div>
              </div>
              <div style={{ display:"flex", justifyContent:"flex-end" }}>
                <button className="btn btn-ghost btn-sm" onClick={() => { setSel(c); setModal("view"); }}><Eye size={13}/>View</button>
              </div>
            </div>
          ))}
          {!shown.length && <p style={{ textAlign:"center", color:C.t3, padding:"32px 0", fontSize:13 }}>No customers found</p>}
        </div>
      ) : (
        <div className="card" style={{ overflow:"hidden" }}>
          <div style={{ overflowX:"auto" }}>
            <table className="data-table">
              <thead><tr>{["Customer","Contact","ID / Passport","Bookings","Spent","Status",""].map(h=><th key={h}>{h}</th>)}</tr></thead>
              <tbody>
                {shown.map(c => (
                  <tr key={c.id}>
                    <td>
                      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                        <Avatar name={c.name}/>
                        <div>
                          <div style={{ fontSize:13, fontWeight:500, color:C.t1 }}>{c.name}</div>
                          <div style={{ fontSize:11, color:C.t3 }}>{c.nationality}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize:12, color:C.t2, display:"flex", alignItems:"center", gap:4 }}><Phone size={10}/>{c.phone}</div>
                      <div style={{ fontSize:11, color:C.t3, display:"flex", alignItems:"center", gap:4, marginTop:2 }}><Mail size={10}/>{c.email}</div>
                    </td>
                    <td style={{ fontSize:11, color:C.t3, fontFamily:"monospace" }}>{c.emiratesId||c.passportNo||"—"}</td>
                    <td style={{ color:C.t1, textAlign:"center" }}>{c.totalBookings}</td>
                    <td style={{ fontSize:13, fontWeight:600, color:C.t1 }}>{fmt(c.totalSpent)}</td>
                    <td><Badge status={c.status}/></td>
                    <td><IconBtn icon={Eye} onClick={() => { setSel(c); setModal("view"); }} hoverColor={C.blue}/></td>
                  </tr>
                ))}
                {!shown.length && <tr><td colSpan={7} style={{ textAlign:"center", color:C.t3, padding:"40px 0" }}>No customers found</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal open={modal==="add"} onClose={() => setModal(null)} title="Add Customer">
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          <Input label="Full Name" placeholder="Mohammed Al Rashidi" value={form.name} onChange={f("name")}/>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <Input label="Phone" placeholder="+971 50 000 0000" value={form.phone} onChange={f("phone")}/>
            <Input label="Email" placeholder="email@example.com" value={form.email} onChange={f("email")}/>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <Input label="Emirates ID" placeholder="784-…" value={form.emiratesId} onChange={f("emiratesId")}/>
            <Input label="Driving License" value={form.license} onChange={f("license")}/>
          </div>
          <Select label="Nationality" options={["UAE","India","UK","USA","Other"].map(v=>({value:v,label:v}))} value={form.nationality} onChange={f("nationality")}/>
        </div>
        <ModalFooter onCancel={() => setModal(null)} onConfirm={addCustomer} confirmLabel="Add Customer" confirmIcon={<Plus size={13}/>}/>
      </Modal>

      <Modal open={modal==="view"} onClose={() => setModal(null)} title={sel?.name}>
        {sel && <><KV label="Phone" value={sel.phone}/><KV label="Email" value={sel.email||"—"}/><KV label="Nationality" value={sel.nationality}/><KV label="Emirates ID" value={sel.emiratesId||"—"}/><KV label="Passport" value={sel.passportNo||"—"}/><KV label="Status" value={<Badge status={sel.status}/>}/><KV label="Total Bookings" value={sel.totalBookings}/><KV label="Lifetime Value" value={fmt(sel.totalSpent)}/></>}
      </Modal>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   DEPOSITS
───────────────────────────────────────────────────────────── */
const DepositsPage = () => {
  const isMobile = useIsMobile();
  const [deposits, setDeposits] = useState(DEPOSITS);
  const [filter, setFilter]     = useState("all");
  const [modal, setModal]       = useState(null);
  const [sel, setSel]           = useState(null);

  const shown   = deposits.filter(d => filter === "all" || d.status === filter);
  const held    = deposits.filter(d => d.status === "held").reduce((s,d) => s+d.amount, 0);
  const released= deposits.filter(d => d.status === "released").reduce((s,d) => s+d.amount, 0);
  const pending = deposits.filter(d => d.status === "pending").reduce((s,d) => s+d.amount, 0);

  const release = id => setDeposits(deposits.map(d => d.id === id ? { ...d, status:"released", releasedAt: new Date().toISOString().slice(0,10) } : d));

  const methIcon = { card:<CreditCard size={11}/>, cash:<Banknote size={11}/>, cheque:<FileText size={11}/> };

  return (
    <div className="anim-fade-up" style={{ padding:"20px 16px" }}>
      {/* Summary */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:16 }}>
        <div className="card glow-amber" style={{ padding:16 }}>
          <div style={{ fontSize:18, fontWeight:700, color:C.amber, letterSpacing:"-0.5px" }}>{fmt(held)}</div>
          <div style={{ fontSize:11, color:C.t3, marginTop:4 }}>Held</div>
          <div style={{ fontSize:11, color:C.t3 }}>{deposits.filter(d=>d.status==="held").length} deposits</div>
        </div>
        <div className="card glow-green" style={{ padding:16 }}>
          <div style={{ fontSize:18, fontWeight:700, color:C.green, letterSpacing:"-0.5px" }}>{fmt(released)}</div>
          <div style={{ fontSize:11, color:C.t3, marginTop:4 }}>Released</div>
          <div style={{ fontSize:11, color:C.t3 }}>{deposits.filter(d=>d.status==="released").length} deposits</div>
        </div>
        <div className="card" style={{ padding:16 }}>
          <div style={{ fontSize:18, fontWeight:700, color:C.t3, letterSpacing:"-0.5px" }}>{fmt(pending)}</div>
          <div style={{ fontSize:11, color:C.t3, marginTop:4 }}>Pending</div>
          <div style={{ fontSize:11, color:C.t3 }}>{deposits.filter(d=>d.status==="pending").length} deposits</div>
        </div>
      </div>

      {/* Filter pills */}
      <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:16 }}>
        {["all","held","released","pending","claimed"].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            style={{ padding:"5px 12px", borderRadius:6, fontSize:13, fontWeight:500, cursor:"pointer", fontFamily:"inherit", transition:"all 0.12s", textTransform:"capitalize",
              background: filter===s ? `${C.blue}12` : C.surface,
              color:      filter===s ? C.blue : C.t2,
              border:     `1px solid ${filter===s ? `${C.blue}30` : C.border}` }}>
            {s}
          </button>
        ))}
      </div>

      {/* Mobile cards */}
      {isMobile ? (
        <div>
          {shown.map(d => (
            <div key={d.id} className="mobile-card">
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
                <div>
                  <div style={{ fontSize:13, fontWeight:600, color:C.blue }}>{d.bookingRef}</div>
                  <div style={{ fontSize:12, color:C.t2, marginTop:2 }}>{d.customer}</div>
                </div>
                <Badge status={d.status}/>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6, marginBottom:10 }}>
                <div style={{ fontSize:12 }}><span style={{ color:C.t3, display:"block" }}>Vehicle</span><span style={{ color:C.t2 }}>{d.vehicle}</span></div>
                <div style={{ fontSize:12 }}><span style={{ color:C.t3, display:"block" }}>Method</span><span style={{ color:C.t2, textTransform:"capitalize" }}>{d.method}</span></div>
                <div style={{ fontSize:12 }}><span style={{ color:C.t3, display:"block" }}>Received</span><span style={{ color:C.t2 }}>{d.receivedAt}</span></div>
                <div style={{ fontSize:12 }}><span style={{ color:C.t3, display:"block" }}>By</span><span style={{ color:C.t2 }}>{d.receivedBy}</span></div>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontSize:16, fontWeight:700, color:C.t1 }}>{fmt(d.amount)}</span>
                <div style={{ display:"flex", gap:6 }}>
                  <button className="btn btn-ghost btn-sm" onClick={() => { setSel(d); setModal("view"); }}><Eye size={13}/>View</button>
                  {d.status === "held" && (
                    <button onClick={() => release(d.id)} style={{ padding:"0 10px", height:32, borderRadius:6, fontSize:12, fontWeight:500, fontFamily:"inherit", cursor:"pointer", border:`1px solid rgba(34,197,94,0.2)`, background:"rgba(34,197,94,0.07)", color:C.green, transition:"all 0.12s" }}>
                      Release
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
          {!shown.length && <p style={{ textAlign:"center", color:C.t3, padding:"32px 0", fontSize:13 }}>No deposits found</p>}
        </div>
      ) : (
        <div className="card" style={{ overflow:"hidden" }}>
          <div style={{ overflowX:"auto" }}>
            <table className="data-table">
              <thead><tr>{["Booking","Customer","Vehicle","Amount","Method","Status","Received",""].map(h=><th key={h}>{h}</th>)}</tr></thead>
              <tbody>
                {shown.map(d => (
                  <tr key={d.id}>
                    <td style={{ color:C.blue, fontWeight:500, fontSize:13 }}>{d.bookingRef}</td>
                    <td style={{ color:C.t1, fontSize:13 }}>{d.customer}</td>
                    <td style={{ color:C.t2, fontSize:13 }}>{d.vehicle}</td>
                    <td style={{ fontSize:14, fontWeight:700, color:C.t1 }}>{fmt(d.amount)}</td>
                    <td>
                      <div style={{ display:"flex", alignItems:"center", gap:6, color:C.t2, fontSize:12, textTransform:"capitalize" }}>
                        <span style={{ color:C.t3 }}>{methIcon[d.method]}</span>{d.method}
                      </div>
                    </td>
                    <td><Badge status={d.status}/></td>
                    <td>
                      <div style={{ fontSize:12, color:C.t2 }}>{d.receivedAt}</div>
                      <div style={{ fontSize:11, color:C.t3 }}>{d.receivedBy}</div>
                    </td>
                    <td>
                      <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                        <IconBtn icon={Eye} onClick={() => { setSel(d); setModal("view"); }} hoverColor={C.blue}/>
                        {d.status === "held" && (
                          <button onClick={() => release(d.id)} style={{ padding:"0 10px", height:28, borderRadius:6, fontSize:12, fontWeight:500, fontFamily:"inherit", cursor:"pointer", border:`1px solid rgba(34,197,94,0.2)`, background:"rgba(34,197,94,0.07)", color:C.green, transition:"all 0.12s" }}>
                            Release
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {!shown.length && <tr><td colSpan={8} style={{ textAlign:"center", color:C.t3, padding:"40px 0" }}>No deposits found</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal open={modal==="view"} onClose={() => setModal(null)} title={`Deposit — ${sel?.bookingRef}`}>
        {sel && <><KV label="Booking" value={sel.bookingRef}/><KV label="Customer" value={sel.customer}/><KV label="Vehicle" value={sel.vehicle}/><KV label="Amount" value={fmt(sel.amount)}/><KV label="Method" value={sel.method}/><KV label="Status" value={<Badge status={sel.status}/>}/><KV label="Received" value={sel.receivedAt}/><KV label="Received By" value={sel.receivedBy}/>{sel.releasedAt && <KV label="Released" value={sel.releasedAt}/>}</>}
      </Modal>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   DAMAGE REPORTS
───────────────────────────────────────────────────────────── */
const DamagePage = () => {
  const [reports, setReports] = useState(DAMAGE_REPORTS);
  const [modal, setModal]     = useState(null);
  const [sel, setSel]         = useState(null);
  const blank = { vehicle:"", plate:"", type:"scratch", severity:"minor", description:"", repairStatus:"pending", estimatedCost:"" };
  const [form, setForm]       = useState(blank);
  const f = k => e => setForm({ ...form, [k]: e.target.value });

  const addReport = () => {
    if (!form.vehicle || !form.description) return;
    setReports([{ ...form, id:"DR"+Date.now(), booking:null, customer:null, estimatedCost:+form.estimatedCost||0, reportedAt:new Date().toISOString().slice(0,10), reportedBy:"Ahmed K." }, ...reports]);
    setModal(null);
  };
  const updateStatus = (id, rs) => setReports(reports.map(r => r.id === id ? { ...r, repairStatus:rs } : r));

  const sevColor = { minor:C.green, moderate:C.amber, major:C.red };
  const repairOpts = ["pending","in_progress","completed","claimed"].map(v=>({value:v,label:v.replace(/_/g," ")}));
  const typeOpts   = ["scratch","dent","crack","mechanical","theft","other"].map(v=>({value:v,label:v.charAt(0).toUpperCase()+v.slice(1)}));
  const sevOpts    = ["minor","moderate","major","totaled"].map(v=>({value:v,label:v.charAt(0).toUpperCase()+v.slice(1)}));
  const vehOpts    = VEHICLES.map(v=>({value:`${v.make} ${v.model}`,label:`${v.make} ${v.model} (${v.plate})`,plate:v.plate}));

  return (
    <div className="anim-fade-up" style={{ padding:"20px 16px" }}>
      <MiniStats stats={[
        { label:"Pending",     value:reports.filter(r=>r.repairStatus==="pending").length,     color:C.amber },
        { label:"In Progress", value:reports.filter(r=>r.repairStatus==="in_progress").length, color:C.blue },
        { label:"Completed",   value:reports.filter(r=>r.repairStatus==="completed").length,   color:C.green },
      ]}/>

      <div style={{ display:"flex", justifyContent:"flex-end", marginBottom:14 }}>
        <button className="btn btn-danger btn-sm" onClick={() => { setForm(blank); setModal("add"); }}><AlertTriangle size={13}/>Log Damage</button>
      </div>

      <div>
        {reports.map(r => (
          <div key={r.id} className="card" style={{ marginBottom:10, padding:18 }}>
            <div style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
              <div style={{ width:36, height:36, borderRadius:8, background:`${sevColor[r.severity]||C.t3}12`, color:sevColor[r.severity]||C.t3, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:2 }}>
                <Wrench size={16}/>
              </div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ display:"flex", flexWrap:"wrap", alignItems:"center", gap:8, marginBottom:6 }}>
                  <span style={{ fontSize:14, fontWeight:600, color:C.t1 }}>{r.vehicle}</span>
                  <span style={{ fontSize:12, color:C.t3, fontFamily:"monospace" }}>{r.plate}</span>
                  {r.booking && <span style={{ fontSize:12, color:C.blue }}>{r.booking}</span>}
                </div>
                <p style={{ fontSize:13, color:C.t2, lineHeight:1.6, marginBottom:8 }}>{r.description}</p>
                <div style={{ display:"flex", flexWrap:"wrap", gap:12, alignItems:"center" }}>
                  <span style={{ fontSize:12, fontWeight:500, color:sevColor[r.severity]||C.t3, textTransform:"capitalize" }}>● {r.severity}</span>
                  <span style={{ fontSize:12, color:C.t3, textTransform:"capitalize" }}>{r.type}</span>
                  <span style={{ fontSize:12, color:C.t3 }}>{r.reportedAt} · {r.reportedBy}</span>
                </div>
              </div>
              {/* Right side */}
              <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:8, flexShrink:0 }}>
                <Badge status={r.repairStatus}/>
                {r.estimatedCost > 0 && <span style={{ fontSize:13, fontWeight:600, color:C.amber }}>{fmt(r.estimatedCost)}</span>}
                <div style={{ display:"flex", gap:4, flexWrap:"wrap", justifyContent:"flex-end" }}>
                  {r.repairStatus === "pending"     && <button onClick={() => updateStatus(r.id,"in_progress")} style={{ height:28, padding:"0 10px", borderRadius:6, fontSize:12, fontWeight:500, fontFamily:"inherit", cursor:"pointer", border:`1px solid ${C.blue}25`, background:`${C.blue}08`, color:C.blue }}>Start</button>}
                  {r.repairStatus === "in_progress" && <button onClick={() => updateStatus(r.id,"completed")}   style={{ height:28, padding:"0 10px", borderRadius:6, fontSize:12, fontWeight:500, fontFamily:"inherit", cursor:"pointer", border:`1px solid ${C.green}25`, background:`${C.green}08`, color:C.green }}>Done</button>}
                  <button className="btn btn-ghost btn-icon btn-sm" onClick={() => { setSel(r); setModal("view"); }}><Eye size={13}/></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal open={modal==="add"} onClose={() => setModal(null)} title="Log Damage Report">
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          <Select label="Vehicle" options={vehOpts} value={form.vehicle} onChange={e => { const v = vehOpts.find(o => o.value === e.target.value); setForm({ ...form, vehicle:e.target.value, plate:v?.plate||"" }); }}/>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <Select label="Type"     options={typeOpts} value={form.type}     onChange={f("type")}/>
            <Select label="Severity" options={sevOpts}  value={form.severity} onChange={f("severity")}/>
          </div>
          <Textarea label="Description" value={form.description} onChange={f("description")} placeholder="Describe the damage…"/>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <Input label="Est. Cost (AED)" type="number" value={form.estimatedCost} onChange={f("estimatedCost")}/>
            <Select label="Status" options={repairOpts} value={form.repairStatus} onChange={f("repairStatus")}/>
          </div>
          <div style={{ border:`1.5px dashed ${C.border2}`, borderRadius:8, padding:"18px 14px", textAlign:"center", cursor:"pointer" }}
            onMouseEnter={e => e.currentTarget.style.borderColor=C.blue}
            onMouseLeave={e => e.currentTarget.style.borderColor=C.border2}>
            <Camera size={18} color={C.t3} style={{ margin:"0 auto 6px" }}/>
            <div style={{ fontSize:13, color:C.t2 }}>Upload photos</div>
            <div style={{ fontSize:11, color:C.t3, marginTop:3 }}>JPG, PNG · 10MB max</div>
          </div>
        </div>
        <ModalFooter onCancel={() => setModal(null)} onConfirm={addReport} confirmLabel="Log Damage" confirmClass="btn-danger" confirmIcon={<AlertTriangle size={13}/>}/>
      </Modal>

      <Modal open={modal==="view"} onClose={() => setModal(null)} title={`Report ${sel?.id}`}>
        {sel && <>
          <KV label="Vehicle" value={sel.vehicle}/>
          <KV label="Plate" value={sel.plate||"—"}/>
          <KV label="Type" value={sel.type}/>
          <KV label="Severity" value={<span style={{ color:sevColor[sel.severity], fontWeight:600, textTransform:"capitalize" }}>{sel.severity}</span>}/>
          <KV label="Status" value={<Badge status={sel.repairStatus}/>}/>
          <KV label="Est. Cost" value={fmt(sel.estimatedCost)}/>
          {sel.actualCost && <KV label="Actual Cost" value={fmt(sel.actualCost)}/>}
          <KV label="Reported" value={sel.reportedAt}/>
          <KV label="By" value={sel.reportedBy}/>
          <div style={{ marginTop:14 }}>
            <div style={{ fontSize:12, color:C.t3, marginBottom:6 }}>Description</div>
            <p style={{ fontSize:13, color:C.t2, background:C.surf2, borderRadius:8, padding:"10px 12px", lineHeight:1.65, border:`1px solid ${C.border}` }}>{sel.description}</p>
          </div>
        </>}
      </Modal>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   ANALYTICS
───────────────────────────────────────────────────────────── */
const AnalyticsPage = () => (
  <div className="anim-fade-up" style={{ padding:"20px 16px" }}>
    <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:10, marginBottom:16 }}>
      {[{l:"Avg Daily Revenue",v:"AED 5,700",t:14,c:C.blue},{l:"Fleet Utilization",v:"78%",t:6,c:C.green},{l:"Avg Booking Value",v:"AED 2,340",t:9,c:C.violet},{l:"Customer LTV",v:"AED 8,900",t:22,c:C.amber}].map(s=>(
        <div key={s.l} className="card" style={{ padding:18 }}>
          <div style={{ fontSize:20, fontWeight:700, color:s.c, letterSpacing:"-0.5px" }}>{s.v}</div>
          <div style={{ display:"flex", justifyContent:"space-between", marginTop:8 }}>
            <span style={{ fontSize:12, color:C.t3 }}>{s.l}</span>
            <span style={{ fontSize:11, fontWeight:600, color:C.green, display:"flex", alignItems:"center", gap:2 }}><TrendingUp size={10}/>+{s.t}%</span>
          </div>
        </div>
      ))}
    </div>

    <div className="card" style={{ padding:18, marginBottom:12 }}>
      <SH title="Monthly Revenue"/>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={CHART_REVENUE} margin={{top:4,right:4,bottom:0,left:-20}}>
          <CartesianGrid strokeDasharray="3 3" stroke={C.border}/>
          <XAxis dataKey="month" tick={{fill:C.t3,fontSize:11}} axisLine={false} tickLine={false}/>
          <YAxis tick={{fill:C.t3,fontSize:10}} axisLine={false} tickLine={false} tickFormatter={v=>`${(v/1000).toFixed(0)}K`}/>
          <Tooltip content={<Tip/>}/>
          <Line type="monotone" dataKey="revenue" name="Revenue (AED)" stroke={C.blue} strokeWidth={2.5} dot={{r:3,fill:C.blue}} activeDot={{r:5}}/>
        </LineChart>
      </ResponsiveContainer>
    </div>

    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:12 }}>
      <div className="card" style={{ padding:18 }}>
        <SH title="Fleet by Category"/>
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <ResponsiveContainer width={120} height={120}>
            <PieChart><Pie data={CHART_CATEGORY} cx="50%" cy="50%" innerRadius={36} outerRadius={54} dataKey="value" paddingAngle={4}>
              {CHART_CATEGORY.map((e,i) => <Cell key={i} fill={e.color}/>)}
            </Pie></PieChart>
          </ResponsiveContainer>
          <div style={{ flex:1 }}>
            {CHART_CATEGORY.map(cat => (
              <div key={cat.name} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:8 }}>
                <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                  <div style={{ width:7, height:7, borderRadius:"50%", background:cat.color, flexShrink:0 }}/>
                  <span style={{ fontSize:12, color:C.t2 }}>{cat.name}</span>
                </div>
                <span style={{ fontSize:12, fontWeight:600, color:C.t1 }}>{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card" style={{ padding:18 }}>
        <SH title="Top Vehicles"/>
        {[{v:"BMW X5 2023",r:"AED 13,500",u:94,c:C.violet},{v:"Mercedes E-Class",r:"AED 12,480",u:88,c:C.blue},{v:"Nissan Patrol",r:"AED 9,600",u:82,c:C.green},{v:"Toyota Camry",r:"AED 7,560",u:76,c:C.amber}].map((item,i)=>(
          <div key={i} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
            <span style={{ fontSize:12, color:C.t3, width:14, textAlign:"center" }}>{i+1}</span>
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                <span style={{ fontSize:12, color:C.t1, fontWeight:500 }}>{item.v}</span>
                <span style={{ fontSize:12, fontWeight:600, color:C.t1 }}>{item.r}</span>
              </div>
              <div style={{ height:3, background:C.border, borderRadius:2, overflow:"hidden" }}>
                <div style={{ height:"100%", width:`${item.u}%`, background:item.c, borderRadius:2 }}/>
              </div>
            </div>
            <span style={{ fontSize:11, color:C.t3, width:26 }}>{item.u}%</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* ─────────────────────────────────────────────────────────────
   NOTIFICATIONS
───────────────────────────────────────────────────────────── */
const NotificationsPage = ({ onRead }) => {
  const [notifs, setNotifs] = useState(NOTIFS_SEED);
  const markAll = () => { setNotifs(notifs.map(n => ({ ...n, read:true }))); onRead?.(); };
  const markOne = id => setNotifs(notifs.map(n => n.id === id ? { ...n, read:true } : n));
  const typeIcon = { warning:<AlertTriangle size={14} color={C.amber}/>, info:<Bell size={14} color={C.blue}/>, success:<CheckCircle2 size={14} color={C.green}/>, error:<XCircle size={14} color={C.red}/> };
  const typeBorder = { warning:`${C.amber}25`, info:`${C.blue}25`, success:`${C.green}25`, error:`${C.red}25` };

  return (
    <div className="anim-fade-up" style={{ padding:"20px 16px", maxWidth:600 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
        <span style={{ fontSize:13, color:C.t3 }}>{notifs.filter(n=>!n.read).length} unread</span>
        <button className="btn btn-ghost btn-sm" onClick={markAll}><Check size={13}/>Mark all read</button>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
        {notifs.map(n => (
          <div key={n.id} onClick={() => markOne(n.id)}
            style={{ background: n.read ? C.surface : C.surf2, border:`1px solid ${n.read ? C.border : typeBorder[n.type]}`, borderRadius:10, padding:"13px 14px", cursor:"pointer", opacity: n.read ? 0.65 : 1, transition:"all 0.12s" }}>
            <div style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
              <div style={{ marginTop:2, flexShrink:0 }}>{typeIcon[n.type]}</div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ display:"flex", justifyContent:"space-between", gap:8 }}>
                  <span style={{ fontSize:14, fontWeight: n.read ? 400 : 600, color: n.read ? C.t2 : C.t1 }}>{n.title}</span>
                  <div style={{ display:"flex", alignItems:"center", gap:6, flexShrink:0 }}>
                    <span style={{ fontSize:11, color:C.t3 }}>{n.time}</span>
                    {!n.read && <div style={{ width:6, height:6, borderRadius:"50%", background:C.blue }}/>}
                  </div>
                </div>
                <p style={{ fontSize:13, color: n.read ? C.t3 : C.t2, marginTop:4, lineHeight:1.55 }}>{n.message}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   SETTINGS
───────────────────────────────────────────────────────────── */
const SettingsPage = () => {
  const [tab, setTab] = useState("company");
  const [saved, setSaved] = useState(false);
  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };
  const tabs = ["company","notifications","billing","team","security"];
  const members = [{name:"Ahmed K.",email:"ahmed@alsaif.ae",role:"Manager"},{name:"Fatima A.",email:"fatima@alsaif.ae",role:"Staff"},{name:"Omar B.",email:"omar@alsaif.ae",role:"Driver"}];

  return (
    <div className="anim-fade-up" style={{ padding:"20px 16px", maxWidth:560 }}>
      <div style={{ display:"flex", gap:4, flexWrap:"wrap", marginBottom:18 }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ padding:"6px 14px", borderRadius:6, fontSize:13, fontWeight:500, cursor:"pointer", fontFamily:"inherit", transition:"all 0.12s", textTransform:"capitalize",
              background: tab===t ? `${C.blue}12` : C.surface,
              color:      tab===t ? C.blue : C.t2,
              border:     `1px solid ${tab===t ? `${C.blue}30` : C.border}` }}>
            {t}
          </button>
        ))}
      </div>

      {tab === "company" && (
        <div className="card" style={{ padding:20 }}>
          <p style={{ fontSize:15, fontWeight:600, color:C.t1, marginBottom:16 }}>Company Profile</p>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            <Input label="Company Name" defaultValue="AlSaif Car Rental LLC"/>
            <Input label="Trade License" defaultValue="TL-2024-DXB-00123"/>
            <Input label="VAT Number" defaultValue="100xxxxxxxxx003"/>
            <Select label="Primary City" options={["Dubai","Abu Dhabi","Sharjah"].map(v=>({value:v,label:v}))}/>
            <Input label="Phone" defaultValue="+971 4 123 4567"/>
          </div>
          <div style={{ marginTop:18 }}>
            <button className="btn btn-primary btn-sm" onClick={save}>{saved?<><Check size={13}/>Saved!</>:"Save Changes"}</button>
          </div>
        </div>
      )}

      {tab === "notifications" && (
        <div className="card" style={{ padding:20 }}>
          <p style={{ fontSize:15, fontWeight:600, color:C.t1, marginBottom:16 }}>Notification Preferences</p>
          {[["New booking created","Push & Email"],["Overdue return","Push & WhatsApp"],["Insurance expiring","Email only"],["Damage logged","Push & Email"],["Deposit pending","Email only"]].map(([l,d])=>(
            <div key={l} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"13px 0", borderBottom:`1px solid ${C.border}` }}>
              <div><p style={{ fontSize:14, color:C.t1, fontWeight:500 }}>{l}</p><p style={{ fontSize:12, color:C.t3, marginTop:2 }}>{d}</p></div>
              <div style={{ width:38, height:20, borderRadius:10, background:C.blue, padding:2, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"flex-end" }}>
                <div style={{ width:16, height:16, borderRadius:"50%", background:"#fff", boxShadow:"0 1px 3px rgba(0,0,0,0.25)" }}/>
              </div>
            </div>
          ))}
          <div style={{ marginTop:18 }}><button className="btn btn-primary btn-sm" onClick={save}>{saved?<><Check size={13}/>Saved!</>:"Save"}</button></div>
        </div>
      )}

      {tab === "billing" && (
        <div className="card" style={{ padding:20 }}>
          <p style={{ fontSize:15, fontWeight:600, color:C.t1, marginBottom:16 }}>Billing & Plan</p>
          <div style={{ background:`${C.blue}08`, border:`1px solid ${C.blue}20`, borderRadius:10, padding:16, marginBottom:14 }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
              <div><p style={{ fontWeight:600, color:C.blue, fontSize:14 }}>Professional Plan</p><p style={{ fontSize:12, color:C.t2, marginTop:3 }}>150 vehicles · 5 branches · Unlimited staff</p></div>
              <span style={{ fontSize:22, fontWeight:700, color:C.t1 }}>AED 1,499<span style={{ fontSize:12, color:C.t3 }}>/mo</span></span>
            </div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:14 }}>
            {[["Next Billing","Feb 01, 2025"],["Vehicles","8 / 150"],["Staff","3 / ∞"],["Status","Active"]].map(([k,v])=>(
              <div key={k} style={{ background:C.surf2, border:`1px solid ${C.border}`, borderRadius:8, padding:"10px 12px" }}>
                <p style={{ fontSize:11, color:C.t3 }}>{k}</p>
                <p style={{ fontSize:13, fontWeight:500, color:C.t1, marginTop:3 }}>{v}</p>
              </div>
            ))}
          </div>
          <button className="btn btn-secondary btn-sm">Manage Subscription</button>
        </div>
      )}

      {tab === "team" && (
        <div className="card" style={{ overflow:"hidden" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 18px", borderBottom:`1px solid ${C.border}` }}>
            <p style={{ fontSize:15, fontWeight:600, color:C.t1 }}>Team Members</p>
            <button className="btn btn-primary btn-sm"><Plus size={13}/>Invite</button>
          </div>
          {members.map(m => (
            <div key={m.email} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"12px 18px", borderBottom:`1px solid ${C.border}` }}>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <div style={{ width:32, height:32, borderRadius:8, background:`${C.blue}18`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <span style={{ fontSize:12, fontWeight:700, color:C.blue }}>{m.name.charAt(0)}</span>
                </div>
                <div><p style={{ fontSize:13, fontWeight:500, color:C.t1 }}>{m.name}</p><p style={{ fontSize:11, color:C.t3 }}>{m.email}</p></div>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <Badge status={m.role === "Manager" ? "active" : "pending"} label={m.role}/>
                <button className="btn btn-ghost btn-icon" style={{ width:28, height:28 }}><MoreVertical size={13}/></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "security" && (
        <div className="card" style={{ padding:20 }}>
          <p style={{ fontSize:15, fontWeight:600, color:C.t1, marginBottom:16 }}>Security</p>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            <Input label="Current Password" type="password" placeholder="••••••••"/>
            <Input label="New Password" type="password" placeholder="••••••••"/>
            <Input label="Confirm Password" type="password" placeholder="••••••••"/>
          </div>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"14px 0", margin:"14px 0", borderTop:`1px solid ${C.border}`, borderBottom:`1px solid ${C.border}` }}>
            <div><p style={{ fontSize:14, fontWeight:500, color:C.t1 }}>Two-Factor Auth</p><p style={{ fontSize:12, color:C.t3, marginTop:2 }}>Extra security layer</p></div>
            <button className="btn btn-secondary btn-sm">Enable 2FA</button>
          </div>
          <button className="btn btn-primary btn-sm" onClick={save}>{saved?<><Check size={13}/>Saved!</>:"Update Password"}</button>
        </div>
      )}
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   APP SHELL
   Single navigation pattern:
   • Desktop (≥768px): Fixed left sidebar, hamburger hidden
   • Mobile  (<768px): No sidebar, hamburger → slide-out drawer
───────────────────────────────────────────────────────────── */
const PAGE_META = {
  dashboard:    ["Dashboard",     "Fleet overview"],
  fleet:        ["Fleet",         "Vehicles & availability"],
  bookings:     ["Bookings",      "Rental bookings"],
  customers:    ["Customers",     "Customer management"],
  deposits:     ["Deposits",      "Security deposits"],
  damage:       ["Damage",        "Incident reports"],
  analytics:    ["Analytics",     "Performance insights"],
  notifications:["Notifications", "Alerts & activity"],
  settings:     ["Settings",      "Configuration"],
};

const AppShell = ({ page, setPage }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notifs, setNotifs] = useState(NOTIFS_SEED);
  const unread = notifs.filter(n => !n.read).length;
  const [title, subtitle] = PAGE_META[page] || ["RentFleet", ""];

  const PAGES = {
    dashboard:    <Dashboard/>,
    fleet:        <FleetPage/>,
    bookings:     <BookingsPage/>,
    customers:    <CustomersPage/>,
    deposits:     <DepositsPage/>,
    damage:       <DamagePage/>,
    analytics:    <AnalyticsPage/>,
    notifications:<NotificationsPage onRead={() => setNotifs(n => n.map(x => ({ ...x, read:true })))}/>,
    settings:     <SettingsPage/>,
  };

  return (
    <div style={{ display:"flex", height:"100vh", overflow:"hidden", background:C.bg }}>
      {/* ── Fixed desktop sidebar ── */}
      <div className="desktop-sidebar" style={{ width:224, flexShrink:0, flexDirection:"column", height:"100vh", overflow:"hidden", position:"sticky", top:0 }}>
        <SidebarContent page={page} setPage={setPage} unread={unread}/>
      </div>

      {/* ── Mobile drawer ── */}
      {drawerOpen && (
        <div className="drawer-overlay anim-fade-in" onClick={() => setDrawerOpen(false)}>
          <div className="drawer-panel anim-slide-x" onClick={e => e.stopPropagation()}>
            <SidebarContent page={page} setPage={setPage} unread={unread} onClose={() => setDrawerOpen(false)}/>
          </div>
        </div>
      )}

      {/* ── Content area ── */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", minWidth:0, overflow:"hidden" }}>
        <TopBar title={title} subtitle={subtitle} onMenu={() => setDrawerOpen(true)} setPage={setPage} unread={unread}/>
        <main className="page-bg" style={{ flex:1, overflowY:"auto" }}>
          {PAGES[page] || PAGES.dashboard}
        </main>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   ROOT
───────────────────────────────────────────────────────────── */
export default function App() {
  const [screen, setScreen] = useState("landing");
  const [page, setPage]     = useState("dashboard");

  const nav = p => { setPage(p); if (screen !== "app") setScreen("app"); };

  return (
    <>
      <GlobalStyles/>
      {screen === "landing"    && <LandingPage    onLogin={() => setScreen("auth")}/>}
      {screen === "auth"       && <AuthPage        onAuth={() => setScreen("onboarding")}/>}
      {screen === "onboarding" && <OnboardingPage  onDone={() => setScreen("app")}/>}
      {screen === "app"        && <AppShell page={page} setPage={nav}/>}
    </>
  );
}