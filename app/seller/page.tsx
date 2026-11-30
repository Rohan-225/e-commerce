"use client";

import { useEffect, useState } from "react";
import { animate, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  BarChart3,
  Bell,
  CalendarDays,
  Footprints,
  Headphones,
  Landmark,
  MessageSquare,
  Moon,
  Package,
  Search,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Store,
  Sun,
  TrendingUp,
  Trophy,
  Users,
  Wallet,
  Watch,
  Zap,
  type LucideIcon,
} from "lucide-react";

import SellerSidebar from "@/components/seller-sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

/* ----------------------------- helpers ----------------------------- */

const smooth = (p: number[][]) =>
  p.reduce((acc, c, i, arr) => {
    if (i === 0) return `M${c[0]},${c[1]}`;
    const prev = arr[i - 1];
    const mx = (prev[0] + c[0]) / 2;
    return `${acc} C${mx},${prev[1]} ${mx},${c[1]} ${c[0]},${c[1]}`;
  }, "");

const rise = {
  hidden: { opacity: 0, y: 22 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.07 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const cardCls =
  "gap-0 rounded-2xl border border-white/80 bg-white p-0 shadow-[0_6px_26px_rgba(16,120,70,0.09)] dark:border-white/10 dark:bg-[#0d1a14] dark:shadow-none";

function CountUp({ to, prefix = "" }: { to: number; prefix?: string }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const c = animate(0, to, { duration: 1.3, ease: "easeOut", onUpdate: (l) => setV(Math.round(l)) });
    return () => c.stop();
  }, [to]);
  return (
    <>
      {prefix}
      {v.toLocaleString("en-IN")}
    </>
  );
}

/* ----------------------------- data ----------------------------- */

const STATS = [
  { title: "Total Sales", to: 82450, prefix: "₹", delta: "+18.5%", icon: Wallet, grad: "from-[#34d399] to-[#16a34a]", color: "#16a34a", bg: "from-emerald-50 to-white dark:from-emerald-950/40 dark:to-[#0d1a14]", data: [3, 4, 3.5, 5, 4, 5.5, 5, 6.5, 6, 8] },
  { title: "Total Orders", to: 1248, prefix: "", delta: "+12.3%", icon: ShoppingCart, grad: "from-[#a855f7] to-[#7c3aed]", color: "#8b5cf6", bg: "from-violet-50 to-white dark:from-violet-950/40 dark:to-[#0d1a14]", data: [2, 3, 2.5, 3.5, 3, 4, 3.5, 5, 6.5, 7.5] },
  { title: "Total Revenue", to: 124780, prefix: "₹", delta: "+16.7%", icon: Wallet, grad: "from-[#60a5fa] to-[#2563eb]", color: "#2563eb", bg: "from-sky-50 to-white dark:from-sky-950/40 dark:to-[#0d1a14]", data: [3, 3.5, 3, 4, 3.5, 4, 4.5, 4, 6, 7.5] },
  { title: "Total Products", to: 48, prefix: "", delta: "+4.3%", icon: Package, grad: "from-[#fb923c] to-[#f97316]", color: "#f97316", bg: "from-orange-50 to-white dark:from-orange-950/40 dark:to-[#0d1a14]", data: [2, 3, 2.5, 3.5, 3, 3.5, 4.5, 4, 6, 7.5] },
  { title: "Total Customers", to: 8126, prefix: "", delta: "+14.6%", icon: Users, grad: "from-[#2dd4bf] to-[#0d9488]", color: "#14b8a6", bg: "from-teal-50 to-white dark:from-teal-950/40 dark:to-[#0d1a14]", data: [2, 2.5, 3, 3.5, 3, 4.5, 4, 5, 5.5, 7.5] },
];

// [day, value in thousands]
const SALES: [number, number][] = [
  [1, 23], [3.5, 35], [6, 45], [8, 35], [9, 33], [10.5, 37], [12.5, 50],
  [15.5, 65], [18, 48], [20.5, 60], [22, 72.5], [24.5, 58], [27, 62], [29.5, 74],
];
const X_DAYS = [1, 5, 10, 15, 20, 25, 30];
const Y_TICKS: [number, string][] = [[0, "₹0"], [25, "₹25k"], [50, "₹50k"], [75, "₹75k"], [100, "₹1L"]];

const STATUS = [
  { name: "Delivered", pct: 62, color: "#16a34a" },
  { name: "Processing", pct: 18, color: "#2563eb" },
  { name: "Shipped", pct: 12, color: "#f59e0b" },
  { name: "Cancelled", pct: 8, color: "#ef4444" },
];

const TOP: { name: string; price: string; growth: string; icon: LucideIcon }[] = [
  { name: "Nike Running Shoes", price: "₹3,499", growth: "22%", icon: Footprints },
  { name: "boAt Rockerz 550", price: "₹2,499", growth: "18%", icon: Headphones },
  { name: "Fire-Boltt Smartwatch", price: "₹3,999", growth: "15%", icon: Watch },
  { name: "boAt Airdopes 141", price: "₹1,299", growth: "12%", icon: Headphones },
  { name: "Skechers Sneakers", price: "₹3,199", growth: "10%", icon: Footprints },
];
const RANK = [
  "bg-yellow-400 text-white",
  "bg-slate-300 text-white",
  "bg-orange-400 text-white",
  "bg-transparent text-slate-700 dark:text-slate-200",
  "bg-transparent text-slate-700 dark:text-slate-200",
];

const ORDERS = [
  { id: "#ORD78450", name: "Ananya Sen", amount: "₹4,999", status: "Delivered", date: "30 Oct, 2026", tint: "bg-rose-200 text-rose-700" },
  { id: "#ORD78449", name: "Vivek Roy", amount: "₹2,499", status: "Shipped", date: "30 Oct, 2026", tint: "bg-sky-200 text-sky-700" },
  { id: "#ORD78448", name: "Arijit Ghosh", amount: "₹999", status: "Processing", date: "29 Oct, 2026", tint: "bg-amber-200 text-amber-700" },
  { id: "#ORD78447", name: "Sneha Dutta", amount: "₹1,499", status: "Delivered", date: "29 Oct, 2026", tint: "bg-pink-200 text-pink-700" },
  { id: "#ORD78446", name: "Rahul Maiti", amount: "₹2,299", status: "Cancelled", date: "28 Oct, 2026", tint: "bg-indigo-200 text-indigo-700" },
];
const STATUS_STYLE: Record<string, string> = {
  Delivered: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300",
  Shipped: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
  Processing: "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300",
  Cancelled: "bg-rose-100 text-rose-600 dark:bg-rose-900/50 dark:text-rose-300",
};

const WEEKS = [
  { label: "Week 1", v: 38 },
  { label: "Week 2", v: 78 },
  { label: "Week 3", v: 88 },
  { label: "Week 4", v: 72 },
];

const ACTIONS: { title: string; icon: LucideIcon; cls: string }[] = [
  { title: "Add Product", icon: Package, cls: "from-emerald-50 to-emerald-100/60 text-emerald-600 dark:from-emerald-950/50 dark:to-emerald-900/20" },
  { title: "Manage Orders", icon: ShoppingCart, cls: "from-sky-50 to-sky-100/60 text-sky-600 dark:from-sky-950/50 dark:to-sky-900/20" },
  { title: "View Reports", icon: BarChart3, cls: "from-violet-50 to-violet-100/60 text-violet-600 dark:from-violet-950/50 dark:to-violet-900/20" },
  { title: "Store Settings", icon: Settings, cls: "from-orange-50 to-orange-100/60 text-orange-500 dark:from-orange-950/50 dark:to-orange-900/20" },
];

/* ----------------------------- parts ----------------------------- */

function Sparkline({ data, color, id }: { data: number[]; color: string; id: string }) {
  const w = 240, h = 70;
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, h - 6 - ((v - min) / (max - min || 1)) * (h - 18)]);
  const line = smooth(pts);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[62px] w-full">
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path d={`${line} L${w},${h} L0,${h} Z`} fill={`url(#${id})`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.6 }} />
      <motion.path d={line} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3, duration: 1.3, ease: "easeInOut" }} />
    </svg>
  );
}

function SalesChart() {
  const W = 620, H = 235, L = 58, R = 14, T = 30, B = 30;
  const pw = W - L - R, ph = H - T - B;
  const X = (d: number) => L + ((d - 1) / 29) * pw;
  const Y = (v: number) => T + ph - (v / 100) * ph;
  const pts = SALES.map(([d, v]) => [X(d), Y(v)]);
  const line = smooth(pts);
  const peak = pts[10];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      <defs>
        <linearGradient id="sales" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#22c55e" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#22c55e" stopOpacity="0.03" />
        </linearGradient>
      </defs>
      {Y_TICKS.map(([v, l]) => (
        <g key={l}>
          <line x1={L} x2={W - R} y1={Y(v)} y2={Y(v)} className="stroke-slate-200 dark:stroke-white/10" />
          <text x={L - 10} y={Y(v) + 4} textAnchor="end" className="fill-slate-700 text-[11.5px] dark:fill-slate-300">{l}</text>
        </g>
      ))}
      {X_DAYS.map((d) => (
        <g key={d}>
          <line x1={X(d)} x2={X(d)} y1={T} y2={T + ph} className="stroke-slate-100 dark:stroke-white/5" />
          <text x={X(d)} y={H - 8} textAnchor="middle" className="fill-slate-700 text-[11.5px] dark:fill-slate-300">Oct {d}</text>
        </g>
      ))}
      <motion.path d={`${line} L${pts[pts.length - 1][0]},${T + ph} L${pts[0][0]},${T + ph} Z`} fill="url(#sales)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.8 }} />
      <motion.path d={line} fill="none" stroke="#16a34a" strokeWidth="2.8" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.4, duration: 1.6, ease: "easeInOut" }} />
      {pts.map((p, i) => (
        <motion.circle key={i} cx={p[0]} cy={p[1]} r="4" className="fill-white stroke-[#16a34a] dark:fill-[#0d1a14]" strokeWidth="2.4" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.6 + i * 0.07 }} style={{ transformOrigin: `${p[0]}px ${p[1]}px` }} />
      ))}
      <g transform={`translate(${peak[0] - 40},${peak[1] - 46})`}>
        <rect width="80" height="36" rx="8" fill="#166534" />
        <path d="M34 36 L40 42 L46 36Z" fill="#166534" />
        <text x="40" y="16" textAnchor="middle" className="fill-white text-[13px] font-bold">₹72,480</text>
        <text x="40" y="29" textAnchor="middle" className="fill-emerald-200 text-[10px]">Oct 22</text>
      </g>
    </svg>
  );
}

function Donut() {
  const r = 60, c = 2 * Math.PI * r, gap = 3;
  let offset = 0;
  return (
    <div className="relative h-[170px] w-[170px] shrink-0">
      <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
        {STATUS.map((s, i) => {
          const len = (s.pct / 100) * c - gap;
          const el = (
            <motion.circle
              key={s.name}
              cx="80" cy="80" r={r}
              fill="none" stroke={s.color} strokeWidth="19"
              strokeDasharray={`${len} ${c - len}`}
              strokeDashoffset={-offset}
              initial={{ opacity: 0, strokeWidth: 0 }}
              animate={{ opacity: 1, strokeWidth: 19 }}
              transition={{ delay: 0.5 + i * 0.15, duration: 0.6 }}
            />
          );
          offset += (s.pct / 100) * c;
          return el;
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[28px] font-bold text-slate-900 dark:text-white">
          <CountUp to={1248} />
        </span>
        <span className="text-[13px] text-slate-700 dark:text-slate-300">Total Orders</span>
      </div>
    </div>
  );
}

function WalletArt() {
  return (
    <motion.svg
      viewBox="0 0 120 90"
      className="h-[84px] w-[110px]"
      animate={{ y: [0, -5, 0] }}
      transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
    >
      <defs>
        <linearGradient id="wal" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#4ade80" /><stop offset="1" stopColor="#16a34a" /></linearGradient>
      </defs>
      <circle cx="30" cy="14" r="9" fill="#fbbf24" />
      <circle cx="30" cy="14" r="5" fill="#f59e0b" />
      <rect x="8" y="26" width="98" height="58" rx="14" fill="url(#wal)" />
      <rect x="62" y="44" width="48" height="22" rx="11" fill="#bbf7d0" />
      <circle cx="76" cy="55" r="5" fill="#16a34a" />
    </motion.svg>
  );
}

function CardTitle({ icon, title, link }: { icon: React.ReactNode; title: string; link?: string }) {
  return (
    <div className="flex items-center justify-between">
      <h3 className="flex items-center gap-2.5 text-[19px] font-bold text-slate-900 dark:text-white">
        {icon}
        {title}
      </h3>
      {link && (
        <button className="group flex items-center gap-1 text-[12.5px] font-semibold text-slate-900 dark:text-slate-100">
          {link} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </button>
      )}
    </div>
  );
}

/* ----------------------------- page ----------------------------- */

export default function SellerDashboardPage() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#eef9f2] dark:bg-[#07110c]">
      <SellerSidebar className="hidden lg:flex" />

      <div className="relative flex min-w-0 flex-1 flex-col">
        <div className="pointer-events-none absolute -top-24 right-20 h-56 w-[520px] rotate-12 rounded-full bg-emerald-300/30 blur-3xl dark:bg-emerald-600/10" />

        {/* Top bar */}
        <motion.header initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} className="relative flex h-[78px] shrink-0 items-center gap-4 px-5">
          <div className="relative max-w-[590px] flex-1">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-800 dark:text-slate-200" />
            <Input
              placeholder="Search products, orders, customers..."
              className="h-[46px] rounded-full border-white bg-white pl-12 pr-12 text-[15px] shadow-[0_4px_20px_rgba(16,120,70,0.08)] focus-visible:ring-emerald-400/50 dark:border-white/10 dark:bg-[#0d1a14]"
            />
            <Search className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-800 dark:text-slate-200" />
          </div>

          <div className="ml-auto flex items-center gap-5">
            <button
              onClick={() => setDark((d) => !d)}
              aria-label="Toggle theme"
              className="relative flex h-10 w-[78px] items-center justify-between rounded-full bg-[#06281b] px-2.5"
            >
              <Sun className="h-5 w-5 text-white" />
              <Moon className="h-5 w-5 text-slate-400" />
              <motion.span
                layout
                transition={{ type: "spring", stiffness: 500, damping: 32 }}
                className={cn(
                  "absolute top-1 flex h-8 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#22c55e] to-[#15803d]",
                  dark ? "right-1" : "left-1"
                )}
              >
                {dark ? <Moon className="h-4 w-4 fill-white text-white" /> : <Sun className="h-4 w-4 text-white" />}
              </motion.span>
            </button>
            <button className="relative" aria-label="Notifications">
              <Bell className="h-6 w-6 text-slate-900 dark:text-slate-100" />
              <span className="absolute -right-2 -top-2 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-red-500 text-[11px] font-bold text-white">3</span>
            </button>
            <button aria-label="Messages">
              <MessageSquare className="h-6 w-6 text-slate-900 dark:text-slate-100" />
            </button>
            <div className="flex items-center gap-2.5">
              <Avatar className="h-12 w-12 ring-2 ring-white dark:ring-white/10">
                <AvatarImage src="/avatar.jpg" alt="Rohan Gupta" />
                <AvatarFallback className="bg-emerald-600 text-white">RG</AvatarFallback>
              </Avatar>
              <div className="hidden leading-tight sm:block">
                <p className="text-[14px] font-semibold text-slate-900 dark:text-white">Rohan Gupta</p>
                <p className="text-[13px] text-slate-700 dark:text-slate-300">Seller</p>
              </div>
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-slate-900 dark:text-white"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
            </div>
          </div>
        </motion.header>

        <main className="relative flex-1 space-y-3.5 overflow-y-auto px-5 pb-6">
          {/* Welcome row */}
          <motion.div variants={rise} initial="hidden" animate="show" custom={0} className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <motion.div
                animate={{ rotate: [0, -4, 4, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="flex h-[58px] w-[62px] items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-200 to-emerald-400 shadow-lg shadow-emerald-500/30"
              >
                <Store className="h-8 w-8 text-emerald-800" strokeWidth={1.6} />
              </motion.div>
              <div>
                <h1 className="text-[28px] font-extrabold leading-tight tracking-tight text-slate-950 dark:text-white">
                  Welcome Back, Rohan! <span className="inline-block origin-[70%_70%] animate-[wave_2s_ease-in-out_infinite]">👋</span>
                </h1>
                <p className="text-[15px] text-slate-800 dark:text-slate-300">Here&apos;s your store performance overview for this month.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Select defaultValue="30">
                <SelectTrigger className="h-12 w-[190px] rounded-xl border-white bg-white text-[15px] font-medium shadow-sm dark:border-white/10 dark:bg-[#0d1a14]">
                  <CalendarDays className="mr-1 h-5 w-5" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">Last 7 Days</SelectItem>
                  <SelectItem value="30">Last 30 Days</SelectItem>
                  <SelectItem value="90">Last 90 Days</SelectItem>
                </SelectContent>
              </Select>
              <Button className="h-12 rounded-xl bg-gradient-to-r from-[#15803d] to-[#16a34a] px-6 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(22,163,74,0.4)] transition-transform hover:scale-[1.03] hover:opacity-95">
                <Store className="mr-2 h-5 w-5" /> View Store <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-5">
            {STATS.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div key={s.title} variants={rise} initial="hidden" animate="show" custom={i + 1} whileHover={{ y: -4 }}>
                  <Card className={cn(cardCls, "relative h-[142px] overflow-hidden bg-gradient-to-b", s.bg)}>
                    <div className="relative z-[1] flex items-start gap-3.5 p-4">
                      <div className={cn("flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg", s.grad)}>
                        <Icon className="h-7 w-7" />
                      </div>
                      <div>
                        <p className="text-[15px] text-slate-800 dark:text-slate-200">{s.title}</p>
                        <p className="text-[28px] font-bold leading-tight text-slate-950 dark:text-white">
                          <CountUp to={s.to} prefix={s.prefix} />
                        </p>
                        <p className="mt-0.5 flex items-center text-[14px] font-semibold text-emerald-600">
                          <ArrowUp className="mr-0.5 h-4 w-4" />
                          {s.delta}
                        </p>
                      </div>
                    </div>
                    <Sparkline data={s.data} color={s.color} id={`s-sp-${i}`} />
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Main grid */}
          <div className="grid grid-cols-1 gap-3.5 xl:grid-cols-[2.6fr_1fr]">
            {/* Left block */}
            <div className="space-y-3.5">
              <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-[1.8fr_1fr]">
                {/* Sales overview */}
                <motion.div variants={rise} initial="hidden" animate="show" custom={6}>
                  <Card className={cn(cardCls, "h-full p-5")}>
                    <div className="flex items-center justify-between">
                      <h3 className="flex items-center gap-2.5 text-[19px] font-bold text-slate-900 dark:text-white">
                        <BarChart3 className="h-6 w-6 text-emerald-600" /> Sales Overview
                      </h3>
                      <Tabs defaultValue="daily">
                        <TabsList className="h-10 rounded-full border border-slate-200 bg-white p-0.5 dark:border-white/10 dark:bg-[#0d1a14]">
                          {["daily", "weekly", "monthly"].map((t) => (
                            <TabsTrigger
                              key={t}
                              value={t}
                              className="rounded-full px-4 text-[14px] font-medium capitalize data-[state=active]:bg-[#16a34a] data-[state=active]:text-white data-[state=active]:shadow-none dark:data-[state=active]:bg-[#16a34a]"
                            >
                              {t}
                            </TabsTrigger>
                          ))}
                        </TabsList>
                      </Tabs>
                    </div>
                    <div className="mt-2">
                      <SalesChart />
                    </div>
                  </Card>
                </motion.div>

                {/* Order status */}
                <motion.div variants={rise} initial="hidden" animate="show" custom={7}>
                  <Card className={cn(cardCls, "h-full p-5")}>
                    <CardTitle icon={<ShoppingCart className="h-6 w-6 text-emerald-600" />} title="Order Status" />
                    <div className="mt-6 flex items-center gap-4">
                      <Donut />
                      <ul className="flex-1 space-y-4">
                        {STATUS.map((s) => (
                          <li key={s.name} className="flex items-center text-[14px] text-slate-800 dark:text-slate-100">
                            <span className="mr-2 h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
                            <span className="flex-1">{s.name}</span>
                            <span className="font-semibold">{s.pct}%</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                </motion.div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-[1.2fr_1fr]">
                {/* Recent orders */}
                <motion.div variants={rise} initial="hidden" animate="show" custom={8}>
                  <Card className={cn(cardCls, "h-full p-5")}>
                    <CardTitle icon={<ShoppingBag className="h-6 w-6 text-emerald-600" />} title="Recent Orders" link="View All Orders" />
                    <Table className="mt-3">
                      <TableHeader>
                        <TableRow className="border-0 bg-slate-100/90 hover:bg-slate-100/90 dark:bg-white/5 dark:hover:bg-white/5">
                          {["#Order ID", "Customer", "Amount", "Status", "Date"].map((h, i) => (
                            <TableHead key={h} colSpan={i === 0 ? 2 : 1} className="h-7 text-[12px] font-semibold text-slate-800 dark:text-slate-200">{h}</TableHead>
                          ))}
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {ORDERS.map((o, i) => (
                          <motion.tr
                            key={o.id}
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.8 + i * 0.07 }}
                            className="border-b border-slate-100 transition-colors hover:bg-emerald-50/70 dark:border-white/5 dark:hover:bg-white/5"
                          >
                            <TableCell className="w-9 py-1.5 pr-0">
                              <Avatar className="h-6 w-6">
                                <AvatarFallback className={cn("text-[10px] font-bold", o.tint)}>
                                  {o.name.split(" ").map((n) => n[0]).join("")}
                                </AvatarFallback>
                              </Avatar>
                            </TableCell>
                            <TableCell className="py-1.5 text-[12px] font-medium text-slate-900 dark:text-white">{o.id}</TableCell>
                            <TableCell className="py-1.5 text-[12px] text-slate-800 dark:text-slate-100">{o.name}</TableCell>
                            <TableCell className="py-1.5 text-[12px] font-bold text-slate-900 dark:text-white">{o.amount}</TableCell>
                            <TableCell className="py-1.5">
                              <Badge className={cn("min-w-[80px] justify-center rounded-full border-0 py-0 text-[11.5px] font-medium shadow-none", STATUS_STYLE[o.status])}>
                                {o.status}
                              </Badge>
                            </TableCell>
                            <TableCell className="py-1.5 text-[12px] text-slate-800 dark:text-slate-100">{o.date}</TableCell>
                          </motion.tr>
                        ))}
                      </TableBody>
                    </Table>
                  </Card>
                </motion.div>

                {/* Earnings */}
                <motion.div variants={rise} initial="hidden" animate="show" custom={9}>
                  <Card className={cn(cardCls, "h-full p-5")}>
                    <div className="flex items-center justify-between">
                      <h3 className="flex items-center gap-2.5 text-[19px] font-bold text-slate-900 dark:text-white">
                        <Landmark className="h-6 w-6 text-emerald-600" /> Earnings Overview
                      </h3>
                      <Select defaultValue="month">
                        <SelectTrigger className="h-8 w-[112px] rounded-lg border-slate-200 bg-white text-[12.5px] font-medium dark:border-white/10 dark:bg-[#0d1a14]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="week">This Week</SelectItem>
                          <SelectItem value="month">This Month</SelectItem>
                          <SelectItem value="year">This Year</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="mt-2 flex items-start justify-between">
                      <div>
                        <p className="text-[31px] font-extrabold leading-tight text-slate-950 dark:text-white">
                          <CountUp to={124780} prefix="₹" />
                        </p>
                        <p className="flex items-center text-[14px] font-semibold text-emerald-600">
                          <ArrowUp className="mr-0.5 h-4 w-4" />
                          +16.7%
                          <span className="ml-1 font-normal text-slate-800 dark:text-slate-300">vs last month</span>
                        </p>
                      </div>
                      <WalletArt />
                    </div>
                    <div className="mt-1 flex h-[104px] items-end justify-between gap-5 border-b border-slate-200 px-2 dark:border-white/10">
                      {WEEKS.map((w, i) => (
                        <div key={w.label} className="flex flex-1 flex-col items-center justify-end">
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${w.v}px` }}
                            transition={{ delay: 1 + i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                            className="w-full max-w-[62px] rounded-t-lg bg-gradient-to-b from-[#22c55e] to-[#15a34a]"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="mt-1 flex justify-between px-2">
                      {WEEKS.map((w) => (
                        <span key={w.label} className="flex-1 text-center text-[12.5px] text-slate-800 dark:text-slate-300">{w.label}</span>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              </div>
            </div>

            {/* Right block */}
            <div className="space-y-3.5">
              <motion.div variants={rise} initial="hidden" animate="show" custom={7}>
                <Card className={cn(cardCls, "p-4")}>
                  <CardTitle icon={<Trophy className="h-6 w-6 fill-yellow-400 text-yellow-500" />} title="Top Selling Products" link="View All" />
                  <ul className="mt-3 space-y-1.5">
                    {TOP.map((p, i) => {
                      const Icon = p.icon;
                      return (
                        <motion.li
                          key={p.name}
                          initial={{ opacity: 0, x: 14 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.8 + i * 0.07 }}
                          whileHover={{ x: 4 }}
                          className="flex items-center gap-2.5 rounded-lg px-1 py-0.5"
                        >
                          <span className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[11px] font-bold", RANK[i])}>{i + 1}</span>
                          <div className="flex h-[42px] w-[58px] shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-white/10">
                            <Icon className="h-6 w-6 text-slate-800 dark:text-slate-100" strokeWidth={1.5} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[12.5px] font-semibold text-slate-900 dark:text-white">{p.name}</p>
                            <p className="text-[12.5px] font-bold text-slate-900 dark:text-white">{p.price}</p>
                          </div>
                          <span className="flex items-center text-[12.5px] font-semibold text-emerald-600">
                            <ArrowUp className="h-3.5 w-3.5" />
                            {p.growth}
                          </span>
                        </motion.li>
                      );
                    })}
                  </ul>
                </Card>
              </motion.div>

              <motion.div variants={rise} initial="hidden" animate="show" custom={9}>
                <Card className={cn(cardCls, "p-4")}>
                  <h3 className="flex items-center gap-2.5 text-[19px] font-bold text-slate-900 dark:text-white">
                    <Zap className="h-6 w-6 fill-yellow-400 text-yellow-500" /> Quick Actions
                  </h3>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    {ACTIONS.map((a) => {
                      const Icon = a.icon;
                      return (
                        <motion.button
                          key={a.title}
                          whileHover={{ y: -4, scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          className={cn(
                            "flex h-[86px] flex-col items-center justify-center gap-1.5 rounded-xl border border-white/80 bg-gradient-to-br shadow-sm dark:border-white/10",
                            a.cls
                          )}
                        >
                          <Icon className="h-7 w-7" strokeWidth={1.8} />
                          <span className="text-[13.5px] font-semibold text-slate-900 dark:text-white">{a.title}</span>
                        </motion.button>
                      );
                    })}
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </main>
      </div>

      <style jsx global>{`
        @keyframes wave {
          0%, 60%, 100% { transform: rotate(0deg); }
          10%, 30% { transform: rotate(16deg); }
          20%, 40% { transform: rotate(-10deg); }
          50% { transform: rotate(8deg); }
        }
      `}</style>
    </div>
  );
}