"use client";

import { useEffect, useState, type CSSProperties } from "react";
import {
  ArrowRight,
  ArrowUp,
  Bell,
  CalendarDays,
  Download,
  Headphones,
  Menu,
  MessageSquare,
  Moon,
  PlusSquare,
  Search,
  Settings,
  ShoppingCart,
  Smartphone,
  SprayCan,
  Star,
  Sun,
  Tag,
  Tv,
  Users,
  Watch,
  Footprints,
  Package,
  Store,
  BarChart3,
  Coins,
  Monitor,
  Shirt,
  Sofa,
  Dumbbell,
  type LucideIcon,
} from "lucide-react";

import AdminSidebar from "@/components/admin-sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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

const cardCls =
  "gap-0 rounded-2xl border border-white/70 bg-white p-0 shadow-[0_4px_22px_rgba(90,70,170,0.08)] dark:border-white/10 dark:bg-[#10101c] dark:shadow-none";

function AnimatedNumber({ value, duration = 1200 }: { value: string | number; duration?: number }) {
  const text = String(value);
  const match = text.match(/-?\d[\d,]*(?:\.\d+)?/);
  const target = match ? Number(match[0].replace(/,/g, "")) : 0;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let frame = 0;
    const startedAt = performance.now();

    const animate = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(target * eased);
      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [duration, target]);

  const formatted = current.toLocaleString("en-IN", {
    maximumFractionDigits: target % 1 === 0 ? 0 : 1,
  });
  const start = match ? text.slice(0, match.index) : "";
  const end = match ? text.slice((match.index ?? 0) + match[0].length) : text;

  return <>{start}{formatted}{end}</>;
}

/* ----------------------------- data ----------------------------- */

const STATS = [
  { title: "Total Revenue", value: "₹24,87,320", delta: "+18.4%", icon: Coins, grad: "from-[#a855f7] to-[#7c3aed]", color: "#a855f7", data: [3, 4, 3.5, 5, 4.5, 6, 7, 9] },
  { title: "Total Orders", value: "12,548", delta: "+12.6%", icon: ShoppingCart, grad: "from-[#3b82f6] to-[#2563eb]", color: "#3b82f6", data: [2, 4, 3, 5, 4, 6, 5.5, 8] },
  { title: "Total Customers", value: "8,932", delta: "+9.8%", icon: Users, grad: "from-[#22c55e] to-[#16a34a]", color: "#22c55e", data: [3, 3.5, 3, 5, 4.5, 4, 6, 8] },
  { title: "Total Sellers", value: "326", delta: "+6.1%", icon: Store, grad: "from-[#fb923c] to-[#f97316]", color: "#f59e0b", data: [3, 4, 3.5, 4, 4.2, 5, 5.5, 7.5] },
  { title: "Total Products", value: "18,420", delta: "+14.2%", icon: Package, grad: "from-[#3b82f6] to-[#2563eb]", color: "#3b82f6", data: [2, 3.5, 3, 4.5, 4, 5.5, 5, 8] },
];

const REVENUE = [
  [1, 1.6], [5, 3.0], [8, 2.6], [10, 4.4], [13, 4.9], [16, 4.1], [20, 5.7],
  [23, 6.9], [25, 7.4], [28, 7.0], [30, 8.6],
];
const X_LABELS = [1, 5, 10, 15, 20, 25, 30];

const STATUS = [
  { name: "Delivered", pct: 62, color: "#16c13b" },
  { name: "Processing", pct: 18, color: "#1d6cf2" },
  { name: "Shipped", pct: 12, color: "#fbb814" },
  { name: "Cancelled", pct: 8, color: "#ef2f3c" },
];

const CATEGORIES: { name: string; pct: number; icon: LucideIcon; tint: string }[] = [
  { name: "Electronics", pct: 32, icon: Monitor, tint: "text-blue-500" },
  { name: "Fashion", pct: 24, icon: Shirt, tint: "text-pink-500" },
  { name: "Home & Furniture", pct: 16, icon: Sofa, tint: "text-slate-500" },
  { name: "Beauty & Personal Care", pct: 12, icon: SprayCan, tint: "text-red-500" },
  { name: "Sports & Fitness", pct: 8, icon: Dumbbell, tint: "text-violet-500" },
];

const REGIONS = [
  { name: "West Bengal", pct: "24.8%", dot: "bg-violet-600" },
  { name: "Maharashtra", pct: "18.6%", dot: "bg-violet-400/70 dark:bg-violet-500" },
  { name: "Delhi NCR", pct: "12.4%", dot: "bg-violet-300 dark:bg-violet-500" },
  { name: "Karnataka", pct: "10.7%", dot: "bg-violet-300 dark:bg-violet-500" },
  { name: "Tamil Nadu", pct: "9.1%", dot: "bg-violet-300 dark:bg-violet-500" },
  { name: "Others", pct: "24.4%", dot: "bg-violet-200 dark:bg-violet-500" },
];

const ORDERS = [
  { id: "#ORD78450", name: "Ananya Sen", amount: "₹4,999", status: "Delivered", date: "30 Oct, 2026", icon: Headphones },
  { id: "#ORD78449", name: "Vivek Roy", amount: "₹2,499", status: "Shipped", date: "30 Oct, 2026", icon: Footprints },
  { id: "#ORD78448", name: "Arijit Ghosh", amount: "₹999", status: "Processing", date: "29 Oct, 2026", icon: Watch },
  { id: "#ORD78447", name: "Sneha Dutta", amount: "₹1,499", status: "Delivered", date: "29 Oct, 2026", icon: SprayCan },
  { id: "#ORD78446", name: "Rahul Maiti", amount: "₹2,299", status: "Cancelled", date: "28 Oct, 2026", icon: Smartphone },
];

const STATUS_STYLE: Record<string, string> = {
  Delivered: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-300 dark:border-emerald-600/60",
  Shipped: "bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-600/60",
  Processing: "bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-300 dark:border-amber-600/60",
  Cancelled: "bg-rose-100 text-rose-600 dark:bg-rose-900/50 dark:text-rose-300 dark:border-rose-600/60",
};

const PRODUCTS = [
  { name: "boAt Rockerz 550", sub: "Wireless Headphones", sold: "1,248 Sold", price: "₹2,499", icon: Headphones },
  { name: "Nike Running Shoes", sub: "Men's Sports Shoes", sold: "986 Sold", price: "₹4,999", icon: Footprints },
  { name: "Smart Watch Pro", sub: "Bluetooth Calling", sold: "742 Sold", price: "₹3,499", icon: Watch },
  { name: 'Samsung 43" 4K Smart TV', sub: "UHD, HDR, Smart TV", sold: "628 Sold", price: "₹29,999", icon: Tv },
];

const ACTIONS = [
  { title: "Add Product", sub: "List a new product", icon: PlusSquare, tint: "bg-violet-100 text-violet-600 dark:bg-violet-900/40 dark:text-violet-300", wrap: "bg-violet-50/70 dark:bg-[#1a1230]" },
  { title: "Manage Orders", sub: "View & process orders", icon: ShoppingCart, tint: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300", wrap: "bg-blue-50/70 dark:bg-[#0f1830]" },
  { title: "Approve Sellers", sub: "Review seller requests", icon: Users, tint: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300", wrap: "bg-emerald-50/70 dark:bg-[#0d2018]" },
  { title: "Create Offer", sub: "Run discounts & campaigns", icon: Tag, tint: "bg-orange-100 text-orange-500 dark:bg-orange-900/40 dark:text-orange-300", wrap: "bg-orange-50/70 dark:bg-[#271710]" },
  { title: "View Reports", sub: "Sales & performance insights", icon: BarChart3, tint: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300", wrap: "bg-sky-50/70 dark:bg-[#0e1a33]" },
  { title: "Platform Settings", sub: "Manage system & preferences", icon: Settings, tint: "bg-violet-100 text-violet-600 dark:bg-violet-900/40 dark:text-violet-300", wrap: "bg-violet-50/70 dark:bg-[#1a1230]" },
];

/* ----------------------------- small parts ----------------------------- */

function Sparkline({ data, color, id }: { data: number[]; color: string; id: string }) {
  const w = 130, h = 48;
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, h - 4 - ((v - min) / (max - min || 1)) * (h - 12)]);
  const line = smooth(pts);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="absolute bottom-0 right-0 h-12 w-[62%]" preserveAspectRatio="none">
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path className="admin-spark-area" d={`${line} L${w},${h} L0,${h} Z`} fill={`url(#${id})`} />
      <path className="admin-chart-line" d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function StatCard({ s, i }: { s: (typeof STATS)[number]; i: number }) {
  const Icon = s.icon;
  return (
    <Card className={cn(cardCls, "relative h-[122px] overflow-hidden")}>
      <div className="flex items-start gap-3 p-4">
        <div className={cn("flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md", s.grad)}>
          <Icon className="h-6 w-6" />
        </div>
        <div className="min-w-0">
          <p className="text-[13.5px] text-slate-600 dark:text-slate-300">{s.title}</p>
          <p className="text-[24px] font-bold leading-tight text-slate-900 dark:text-white">
            <AnimatedNumber value={s.value} />
          </p>
          <p className="mt-1 flex items-center text-[13px] font-semibold text-emerald-500">
            <ArrowUp className="mr-0.5 h-3.5 w-3.5" />
            <AnimatedNumber value={s.delta} duration={900} />
          </p>
        </div>
      </div>
      <Sparkline data={s.data} color={s.color} id={`sp-${i}`} />
    </Card>
  );
}

function RatingCard() {
  return (
    <Card className={cn(cardCls, "relative h-[122px] overflow-hidden")}>
      <div className="flex items-start gap-3 p-4">
        <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff4d9d] to-[#ec2f86] text-white shadow-md">
          <Star className="h-6 w-6" />
        </div>
        <div>
          <p className="text-[13.5px] text-slate-600 dark:text-slate-300">Avg. Rating</p>
          <p className="text-[24px] font-bold leading-tight text-slate-900 dark:text-white">
            <AnimatedNumber value="4.8" duration={900} />
          </p>
          <div className="mt-1.5 flex gap-0.5">
            {Array.from({ length: 5 }).map((_, k) => (
              <Star key={k} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
        </div>
      </div>
      <Sparkline data={[3, 4, 3, 5, 4, 5.5, 5, 7]} color="#ec4899" id="sp-rating" />
    </Card>
  );
}

function RevenueChart() {
  const W = 560, H = 190, L = 46, R = 8, T = 22, B = 26;
  const pw = W - L - R, ph = H - T - B;
  const X = (d: number) => L + ((d - 1) / 29) * pw;
  const Y = (v: number) => T + ph - (v / 10) * ph;
  const pts = REVENUE.map(([d, v]) => [X(d), Y(v)]);
  const line = smooth(pts);
  const peak = pts[8];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      <defs>
        <linearGradient id="rev" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      {[0, 2, 4, 6, 8, 10].map((v) => (
        <text key={v} x={L - 10} y={Y(v) + 4} textAnchor="end" className="fill-slate-600 text-[11px] dark:fill-slate-300">
          {v === 0 ? "₹0" : `₹${v}L`}
        </text>
      ))}
      <line x1={L - 4} x2={L - 4} y1={T} y2={T + ph} className="stroke-slate-300 dark:stroke-white/20" />
      <line x1={L - 4} x2={W - R} y1={T + ph} y2={T + ph} className="stroke-slate-300 dark:stroke-white/20" />
      <path className="admin-chart-area" d={`${line} L${pts[pts.length - 1][0]},${T + ph} L${pts[0][0]},${T + ph} Z`} fill="url(#rev)" />
      <path className="admin-chart-line" d={line} fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" />
      {pts.map((p, i) => (
        <circle
          key={i}
          cx={p[0]}
          cy={p[1]}
          r="3.6"
          className="admin-chart-point fill-white stroke-[#7c3aed] dark:fill-[#1b0f3d]"
          style={{ animationDelay: `${300 + i * 70}ms` }}
          strokeWidth="2"
        />
      ))}
      <g className="admin-chart-tooltip" transform={`translate(${peak[0] - 31},${peak[1] - 34})`}>
        <rect width="62" height="22" rx="6" fill="#7c3aed" />
        <text x="31" y="15" textAnchor="middle" className="fill-white text-[11px] font-semibold">₹8,24,000</text>
      </g>
      {X_LABELS.map((d) => (
        <text key={d} x={X(d)} y={H - 6} textAnchor="middle" className="fill-slate-600 text-[11px] dark:fill-slate-300">
          {d} Oct
        </text>
      ))}
    </svg>
  );
}

function Donut() {
  const r = 60, c = 2 * Math.PI * r, gap = 4;
  let offset = 0;
  return (
    <div className="relative h-[170px] w-[170px] shrink-0">
      <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
        {STATUS.map((s) => {
          const len = (s.pct / 100) * c - gap;
          const el = (
            <circle
              key={s.name}
              cx="80" cy="80" r={r}
              fill="none" stroke={s.color} strokeWidth="18"
              strokeDasharray={`${len} ${c - len}`}
              strokeDashoffset={-offset}
              className="admin-donut-segment"
              style={{ animationDelay: `${offset / c * 260}ms` }}
            />
          );
          offset += (s.pct / 100) * c;
          return el;
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[24px] font-bold text-slate-900 dark:text-white">
          <AnimatedNumber value="12,548" />
        </span>
        <span className="text-[13px] text-slate-600 dark:text-slate-300">Total Orders</span>
      </div>
    </div>
  );
}

function IndiaMap() {
  const pins: [number, number][] = [[160, 92], [76, 128], [82, 52], [82, 162], [104, 178]];
  return (
    <svg viewBox="0 0 210 230" className="h-[190px] w-[190px] shrink-0">
      <defs>
        <linearGradient id="map" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#c4b5f5" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <path
        d="M78 8 L96 4 L110 16 L108 30 L124 40 L142 44 L158 52 L172 60 L186 66 L198 72 L188 82 L176 78 L168 88 L160 86 L150 94 L148 106 L140 114 L134 130 L126 148 L118 170 L108 192 L100 208 L94 216 L88 202 L80 184 L72 162 L62 142 L50 126 L38 114 L26 108 L36 98 L48 94 L56 82 L52 68 L62 56 L72 42 L76 26 Z"
        fill="url(#map)"
        className="opacity-80 dark:opacity-100"
      />
      {pins.map(([x, y], i) => (
        <g
          key={i}
          className="admin-map-pin"
          style={{ animationDelay: `${500 + i * 120}ms` }}
          transform={`translate(${x - 8},${y - 22})`}
        >
          <path d="M8 0C3.6 0 0 3.5 0 8c0 6 8 14 8 14s8-8 8-14c0-4.5-3.6-8-8-8z" fill="#7c3aed" stroke="white" strokeWidth="1.2" />
          <circle cx="8" cy="8" r="3" fill="white" />
        </g>
      ))}
    </svg>
  );
}

function CardHeader2({ title, link }: { title: string; link?: string }) {
  return (
    <div className="flex items-center justify-between">
      <h3 className="text-[19px] font-bold text-slate-900 dark:text-white">{title}</h3>
      {link && (
        <button className="flex items-center gap-1 text-[13px] font-semibold text-[#6d28d9] dark:text-violet-400">
          {link} <ArrowRight className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

/* ----------------------------- page ----------------------------- */

export default function AdminDashboardPage() {
  const [dark, setDark] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className={cn("admin-dashboard flex h-screen w-full overflow-hidden bg-[#0a0b2b]", dark && "bg-[#04040a]")}>
      {sidebarOpen && <AdminSidebar className="admin-sidebar hidden lg:flex" />}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="admin-topbar flex h-[68px] shrink-0 items-center gap-4 bg-[#0a0b2b] px-5 text-white dark:bg-[#04040a]">
          <button onClick={() => setSidebarOpen((o) => !o)} aria-label="Toggle sidebar" className="rounded-md p-1.5 hover:bg-white/10">
            <Menu className="h-6 w-6" />
          </button>
          <div className="relative max-w-[510px] flex-1">
            <Input
              placeholder="Search for orders, products, sellers, customers..."
              className="h-11 rounded-xl border-white/20 bg-white/5 pr-11 text-[14.5px] text-white placeholder:text-slate-300 focus-visible:ring-violet-500/50"
            />
            <Search className="absolute right-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-white" />
          </div>

          <div className="ml-auto flex items-center gap-5">
            {/* theme toggle */}
            <button
              onClick={() => setDark((d) => !d)}
              aria-label="Toggle theme"
              className="relative flex h-10 w-[52px] items-center rounded-full bg-white/10 px-2"
            >
              <Sun className="h-5 w-5 text-slate-200" />
              <span
                className={cn(
                  "absolute right-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#6d28d9] transition-opacity",
                  dark ? "opacity-100" : "opacity-0"
                )}
              >
                <Moon className="h-4 w-4 fill-white text-white" />
              </span>
            </button>
            <button className="relative" aria-label="Notifications">
              <Bell className="h-6 w-6" />
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-[#0a0b2b] dark:ring-[#04040a]" />
            </button>
            <button aria-label="Messages">
              <MessageSquare className="h-6 w-6" />
            </button>
            <div className="h-9 w-px bg-white/15" />
            <div className="flex items-center gap-3">
              <Avatar className="h-11 w-11 ring-2 ring-white/20">
                <AvatarImage src="/avatar.jpg" alt="Rohan Gupta" />
                <AvatarFallback className="bg-violet-600 text-white">RG</AvatarFallback>
              </Avatar>
              <div className="hidden leading-tight sm:block">
                <p className="text-[15px] font-semibold">Rohan Gupta</p>
                <p className="text-[13px] text-slate-300">Super Admin</p>
              </div>
              <svg viewBox="0 0 24 24" className="h-4 w-4"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
            </div>
          </div>
        </header>

        {/* Main */}
        <main className="admin-main flex-1 overflow-y-auto rounded-tl-[28px] bg-[#f4f3fb] p-6 dark:bg-[#0b0b14]">
          {/* Welcome */}
          <div className="admin-entrance flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-[30px] font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white">
                Welcome Back, Rohan! <span className="inline-block">👋</span>
              </h1>
              <p className="text-[15px] text-slate-700 dark:text-slate-300">
                Here&apos;s what&apos;s happening with your marketplace today.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Select defaultValue="30">
                <SelectTrigger className="h-11 w-[170px] rounded-xl border-slate-200 bg-white text-[14.5px] font-medium dark:border-white/15 dark:bg-[#12121e]">
                  <CalendarDays className="mr-1 h-[18px] w-[18px]" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">Last 7 Days</SelectItem>
                  <SelectItem value="30">Last 30 Days</SelectItem>
                  <SelectItem value="90">Last 90 Days</SelectItem>
                </SelectContent>
              </Select>
              <Button className="h-11 rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-5 text-[14.5px] font-semibold text-white shadow-[0_6px_18px_rgba(124,58,237,0.4)] hover:opacity-90">
                <Download className="mr-2 h-[18px] w-[18px]" /> Export Report
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="admin-stagger mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-6">
            {STATS.map((s, i) => (
              <StatCard key={s.title} s={s} i={i} />
            ))}
            <RatingCard />
          </div>

          {/* Row 2 */}
          <div className="admin-stagger mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[1.55fr_1fr_1fr]">
            {/* Revenue */}
            <Card className={cn(cardCls, "p-5")}>
              <div className="flex items-start justify-between">
                <h3 className="text-[19px] font-bold text-slate-900 dark:text-white">Revenue Overview</h3>
                <Tabs defaultValue="revenue">
                  <TabsList className="h-9 rounded-full border border-slate-200 bg-white p-0.5 dark:border-white/15 dark:bg-[#12121e]">
                    {["revenue", "orders", "customers"].map((t) => (
                      <TabsTrigger
                        key={t}
                        value={t}
                        className="rounded-full px-3.5 text-[12.5px] font-medium capitalize data-[state=active]:bg-[#7c3aed] data-[state=active]:text-white data-[state=active]:shadow-none dark:data-[state=active]:bg-[#7c3aed]"
                      >
                        {t}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
              </div>
              <p className="mt-1 text-[28px] font-bold text-slate-900 dark:text-white">
                <AnimatedNumber value="₹24,87,320" />
              </p>
              <p className="flex items-center text-[14px] font-semibold text-emerald-500">
                <ArrowUp className="mr-0.5 h-4 w-4" />
                <AnimatedNumber value="+18.4%" duration={900} />
                <span className="ml-1 font-normal text-slate-600 dark:text-slate-300">vs. previous 30 days</span>
              </p>
              <div className="mt-2">
                <RevenueChart />
              </div>
            </Card>

            {/* Orders by status */}
            <Card className={cn(cardCls, "p-5")}>
              <h3 className="text-[19px] font-bold text-slate-900 dark:text-white">Orders by Status</h3>
              <div className="mt-4 flex items-center gap-5">
                <Donut />
                <ul className="flex-1 space-y-3.5">
                  {STATUS.map((s, i) => (
                    <li
                      key={s.name}
                      className="admin-list-row flex items-center text-[14.5px] text-slate-800 dark:text-slate-100"
                      style={{ animationDelay: `${450 + i * 70}ms` }}
                    >
                      <span className="mr-2.5 h-3 w-3 rounded-full" style={{ background: s.color }} />
                      <span className="flex-1">{s.name}</span>
                      <span className="font-semibold"><AnimatedNumber value={`${s.pct}%`} duration={900} /></span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>

            {/* Top categories */}
            <Card className={cn(cardCls, "p-5")}>
              <CardHeader2 title="Top Selling Categories" link="View All" />
              <ul className="mt-4 space-y-4">
                {CATEGORIES.map((c, i) => {
                  const Icon = c.icon;
                  return (
                    <li
                      key={c.name}
                      className="admin-list-row flex items-center gap-3"
                      style={{ animationDelay: `${420 + i * 75}ms` }}
                    >
                      <div className="flex h-8 w-9 items-center justify-center rounded-md bg-slate-100 dark:bg-white/10">
                        <Icon className={cn("h-5 w-5", c.tint)} />
                      </div>
                      <div className="flex-1">
                        <p className="text-[13px] font-medium text-slate-800 dark:text-slate-100">{c.name}</p>
                        <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-200 dark:bg-white/15">
                          <div className="admin-progress h-full rounded-full bg-[#7c3aed]" style={{ "--progress": `${(c.pct / 32) * 38}%`, animationDelay: `${500 + i * 90}ms` } as CSSProperties} />
                        </div>
                      </div>
                      <span className="w-9 text-right text-[14px] font-medium text-slate-800 dark:text-slate-100">
                        <AnimatedNumber value={`${c.pct}%`} duration={900} />
                      </span>
                    </li>
                  );
                })}
              </ul>
            </Card>
          </div>

          {/* Row 3 */}
          <div className="admin-stagger mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[1fr_1.7fr_1fr]">
            {/* Sales by region */}
            <Card className={cn(cardCls, "p-5")}>
              <h3 className="text-[19px] font-bold text-slate-900 dark:text-white">Sales by Region</h3>
              <div className="mt-3 flex items-center gap-3">
                <IndiaMap />
                <ul className="flex-1 space-y-3">
                  {REGIONS.map((r, i) => (
                    <li
                      key={r.name}
                      className="admin-list-row flex items-center text-[13px] text-slate-800 dark:text-slate-100"
                      style={{ animationDelay: `${420 + i * 65}ms` }}
                    >
                      <span className={cn("mr-2 h-2 w-2 rounded-full", r.dot)} />
                      <span className="flex-1">{r.name}</span>
                      <span className="font-medium"><AnimatedNumber value={r.pct} duration={900} /></span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>

            {/* Recent orders */}
            <Card className={cn(cardCls, "p-5")}>
              <CardHeader2 title="Recent Orders" link="View All Orders" />
              <Table className="mt-3">
                <TableHeader>
                  <TableRow className="border-0 bg-slate-100/80 hover:bg-slate-100/80 dark:bg-white/5 dark:hover:bg-white/5">
                    <TableHead className="h-8 w-12" />
                    <TableHead className="h-8 text-[12px] font-semibold text-slate-700 dark:text-slate-200">Order ID</TableHead>
                    <TableHead className="h-8 text-[12px] font-semibold text-slate-700 dark:text-slate-200">Customer</TableHead>
                    <TableHead className="h-8 text-[12px] font-semibold text-slate-700 dark:text-slate-200">Amount</TableHead>
                    <TableHead className="h-8 text-[12px] font-semibold text-slate-700 dark:text-slate-200">Status</TableHead>
                    <TableHead className="h-8 text-[12px] font-semibold text-slate-700 dark:text-slate-200">Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ORDERS.map((o, i) => {
                    const Icon = o.icon;
                    return (
                      <TableRow
                        key={o.id}
                        className="admin-table-row border-slate-100 hover:bg-transparent dark:border-white/5"
                        style={{ animationDelay: `${400 + i * 75}ms` }}
                      >
                        <TableCell className="py-2">
                          <Icon className="h-7 w-7 text-slate-700 dark:text-slate-200" strokeWidth={1.5} />
                        </TableCell>
                        <TableCell className="py-2 text-[12.5px] text-slate-800 dark:text-slate-100">{o.id}</TableCell>
                        <TableCell className="py-2 text-[12.5px] text-slate-800 dark:text-slate-100">{o.name}</TableCell>
                        <TableCell className="py-2 text-[12.5px] font-semibold text-slate-900 dark:text-white">
                          <AnimatedNumber value={o.amount} duration={1000} />
                        </TableCell>
                        <TableCell className="py-2">
                          <Badge variant="outline" className={cn("rounded-md border-transparent px-3 py-0.5 text-[12px] font-medium", STATUS_STYLE[o.status])}>
                            {o.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="py-2 text-[12.5px] text-slate-800 dark:text-slate-100">{o.date}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </Card>

            {/* Top products */}
            <Card className={cn(cardCls, "p-5")}>
              <CardHeader2 title="Top Products" link="View All" />
              <ul className="mt-4 space-y-5">
                {PRODUCTS.map((p, i) => {
                  const Icon = p.icon;
                  return (
                    <li
                      key={p.name}
                      className="admin-list-row flex items-center gap-3"
                      style={{ animationDelay: `${420 + i * 75}ms` }}
                    >
                      <Icon className="h-9 w-9 shrink-0 text-slate-800 dark:text-slate-100" strokeWidth={1.4} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[12.5px] font-semibold text-slate-900 dark:text-white">{p.name}</p>
                        <p className="truncate text-[12px] text-slate-600 dark:text-slate-300">{p.sub}</p>
                      </div>
                      <span className="text-[12px] text-slate-700 dark:text-slate-200">
                        <AnimatedNumber value={p.sold} duration={1000} />
                      </span>
                      <span className="w-[62px] text-right text-[13px] font-bold text-slate-900 dark:text-white">
                        <AnimatedNumber value={p.price} duration={1000} />
                      </span>
                    </li>
                  );
                })}
              </ul>
            </Card>
          </div>

          {/* Quick actions */}
          <div className="admin-stagger mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-6">
            {ACTIONS.map((a) => {
              const Icon = a.icon;
              return (
                <button
                  key={a.title}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl border border-white/70 p-3 text-left shadow-[0_4px_22px_rgba(90,70,170,0.06)] transition-transform hover:-translate-y-0.5 dark:border-white/10 dark:shadow-none",
                    a.wrap
                  )}
                >
                  <span className={cn("flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-xl", a.tint)}>
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[15px] font-bold text-slate-900 dark:text-white">{a.title}</span>
                    <span className="block truncate text-[12px] text-slate-600 dark:text-slate-300">{a.sub}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}