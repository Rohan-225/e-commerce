"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  Backpack,
  Bell,
  ChevronLeft,
  ChevronRight,
  Crown,
  Footprints,
  Gift,
  Headphones,
  Heart,
  IndianRupee,
  Laptop,
  Mail,
  Moon,
  Phone,
  Search,
  ShoppingBag,
  ShoppingCart,
  Star,
  Sun,
  User,
  Watch,
  type LucideIcon,
} from "lucide-react";

import UserSidebar from "@/components/user-sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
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
    transition: { delay: 0.08 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const cardCls =
  "gap-0 rounded-2xl border border-white/80 bg-white p-0 shadow-[0_6px_26px_rgba(90,70,170,0.09)] dark:border-white/10 dark:bg-[#12111f] dark:shadow-none";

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
  { title: "Total Orders", to: 5, prefix: "", delta: "+20%", icon: ShoppingBag, grad: "from-[#a855f7] to-[#7c3aed]", color: "#3b82f6", data: [2, 2.5, 2, 3, 2.8, 4, 5, 7] },
  { title: "Cart Items", to: 3, prefix: "", delta: "+50%", icon: ShoppingCart, grad: "from-[#34d399] to-[#16a34a]", color: "#22c55e", data: [2, 2.2, 3, 2.5, 3.5, 4.5, 5, 7] },
  { title: "Wishlist Items", to: 8, prefix: "", delta: "+14%", icon: Heart, grad: "from-[#3b82f6] to-[#1d4ed8]", color: "#3b82f6", data: [3, 4, 3, 4.5, 4, 5, 4.5, 6] },
  { title: "Total Spent", to: 24850, prefix: "₹", delta: "+18%", icon: IndianRupee, grad: "from-[#fb923c] to-[#f97316]", color: "#f59e0b", data: [2, 3, 2.5, 3.5, 3, 4.5, 4, 6] },
  { title: "Reward Points", to: 1250, prefix: "", delta: "+25%", icon: Star, grad: "from-[#fbbf24] to-[#f59e0b]", color: "#f59e0b", data: [2, 2.5, 3, 2.8, 3.8, 3.5, 4.5, 6] },
];

const ORDERS: { id: string; icon: LucideIcon; amount: string; status: string; date: string; action: string }[] = [
  { id: "#ORD78450", icon: Footprints, amount: "₹2,499", status: "Delivered", date: "30 Oct, 2026", action: "Track" },
  { id: "#ORD78449", icon: Headphones, amount: "₹2,499", status: "Shipped", date: "28 Oct, 2026", action: "Track" },
  { id: "#ORD78448", icon: Watch, amount: "₹999", status: "Processing", date: "25 Oct, 2026", action: "Track" },
  { id: "#ORD78447", icon: Backpack, amount: "₹1,499", status: "Cancelled", date: "22 Oct, 2026", action: "View" },
  { id: "#ORD78446", icon: Footprints, amount: "₹3,199", status: "Delivered", date: "20 Oct, 2026", action: "Track" },
];

const STATUS: Record<string, string> = {
  Delivered: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300",
  Shipped: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
  Processing: "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300",
  Cancelled: "bg-rose-100 text-rose-600 dark:bg-rose-900/50 dark:text-rose-300",
};

const WISHLIST = [
  { name: "Apple AirPods (2nd Gen)", price: "₹9,999", icon: Headphones, tint: "from-slate-100 to-slate-200 text-slate-500" },
  { name: "boAt Smartwatch", price: "₹3,499", icon: Watch, tint: "from-zinc-200 to-zinc-300 text-zinc-700" },
  { name: "Nike Running Shoes", price: "₹4,999", icon: Footprints, tint: "from-rose-50 to-slate-200 text-slate-700" },
];

const RECOMMENDED = [
  { name: "HP Laptop 15", price: "₹54,999", rating: "4.5", icon: Laptop, tint: "from-sky-50 to-blue-100 text-blue-700" },
  { name: "Nike Air Max", price: "₹7,999", rating: "4.6", icon: Footprints, tint: "from-slate-50 to-slate-200 text-slate-700" },
  { name: "Sony Headphones", price: "₹5,999", rating: "4.5", icon: Headphones, tint: "from-violet-50 to-slate-200 text-slate-800" },
  { name: "Skybags Backpack", price: "₹2,499", rating: "4.4", icon: Backpack, tint: "from-blue-50 to-slate-200 text-sky-800" },
];

const SLIDES = [
  { title: "Welcome Back, Rohan!", sub: "Happy Shopping! Discover amazing deals just for you.", cta: "Start Shopping" },
  { title: "Festive Offers Are Live!", sub: "Save up to 60% on electronics, fashion and more.", cta: "View Offers" },
  { title: "Earn 2x Reward Points", sub: "Premium members get double points on every order.", cta: "Learn More" },
];

/* ----------------------------- parts ----------------------------- */

function Sparkline({ data, color, id }: { data: number[]; color: string; id: string }) {
  const w = 130, h = 50;
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, h - 4 - ((v - min) / (max - min || 1)) * (h - 12)]);
  const line = smooth(pts);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="absolute bottom-0 right-0 h-[52px] w-[62%]">
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path d={`${line} L${w},${h} L0,${h} Z`} fill={`url(#${id})`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.6 }} />
      <motion.path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.4, duration: 1.2, ease: "easeInOut" }}
      />
    </svg>
  );
}

function ProductArt({ icon: Icon, tint, className }: { icon: LucideIcon; tint: string; className?: string }) {
  return (
    <div className={cn("flex items-center justify-center rounded-xl bg-gradient-to-br", tint, className)}>
      <Icon className="h-1/2 w-1/2" strokeWidth={1.3} />
    </div>
  );
}

function BannerArt() {
  return (
    <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[58%] md:block">
      {/* tag card */}
      <motion.div
        animate={{ rotate: [14, 10, 14], y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute right-14 top-6 flex h-[110px] w-[130px] items-center justify-center rounded-2xl bg-gradient-to-br from-[#7c3aed] to-[#4c1d95] p-3 text-center shadow-[0_14px_30px_rgba(76,29,149,0.45)]"
      >
        <p className="text-[19px] font-extrabold leading-tight text-white">
          Big Savings Today!
        </p>
      </motion.div>

      {/* bags */}
      <motion.svg
        viewBox="0 0 420 190"
        className="absolute bottom-0 left-0 h-full w-[82%]"
        animate={{ y: [0, -4, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
      >
        <defs>
          <linearGradient id="bagP" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#a78bfa" /><stop offset="1" stopColor="#6d28d9" /></linearGradient>
          <linearGradient id="bagK" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#f9a8d4" /><stop offset="1" stopColor="#ec4899" /></linearGradient>
          <linearGradient id="gift" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#fde68a" /><stop offset="1" stopColor="#f59e0b" /></linearGradient>
        </defs>
        {/* purple bag */}
        <path d="M140 40 Q155 5 175 40" fill="none" stroke="#7c3aed" strokeWidth="5" />
        <rect x="112" y="38" width="86" height="120" rx="8" fill="url(#bagP)" />
        {/* pink bag */}
        <path d="M232 18 Q250 -10 270 18" fill="none" stroke="#db2777" strokeWidth="5" />
        <rect x="205" y="16" width="90" height="142" rx="8" fill="url(#bagK)" />
        {/* gifts */}
        <rect x="30" y="112" width="92" height="56" rx="6" fill="#f472b6" />
        <rect x="30" y="112" width="92" height="12" rx="4" fill="#fb7185" />
        <rect x="70" y="112" width="12" height="56" fill="#fde68a" />
        <ellipse cx="62" cy="106" rx="14" ry="9" fill="#fbbf24" />
        <ellipse cx="90" cy="106" rx="14" ry="9" fill="#f59e0b" />
        <rect x="120" y="126" width="62" height="42" rx="5" fill="#7c3aed" />
        <rect x="145" y="126" width="9" height="42" fill="#fbbf24" />
        <rect x="300" y="118" width="70" height="50" rx="5" fill="url(#gift)" />
        <rect x="330" y="118" width="10" height="50" fill="#f97316" />
        <ellipse cx="335" cy="112" rx="15" ry="8" fill="#fb923c" />
        {/* leaves */}
        <ellipse cx="22" cy="156" rx="18" ry="6" fill="#34d399" transform="rotate(-20 22 156)" />
      </motion.svg>

      {/* cart */}
      <motion.div
        animate={{ x: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 3.6, ease: "easeInOut" }}
        className="absolute bottom-3 right-[26%]"
      >
        <ShoppingCart className="h-[120px] w-[120px] text-[#5b2bd9] drop-shadow-xl" strokeWidth={1.6} />
      </motion.div>
    </div>
  );
}

function SectionTitle({ icon, title, link }: { icon: React.ReactNode; title: string; link: string }) {
  return (
    <div className="flex items-center justify-between">
      <h3 className="flex items-center gap-2.5 text-[19px] font-bold text-slate-900 dark:text-white">
        {icon}
        {title}
      </h3>
      <button className="group flex items-center gap-1 text-[13px] font-semibold text-[#5b2bd9] dark:text-violet-400">
        {link} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
      </button>
    </div>
  );
}

/* ----------------------------- page ----------------------------- */

export default function UserDashboardPage() {
  const [dark, setDark] = useState(false);
  const [slide, setSlide] = useState(0);
  const [liked, setLiked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);

  const go = (d: number) => setSlide((s) => (s + d + SLIDES.length) % SLIDES.length);
  const toggleLike = (k: string) => setLiked((l) => ({ ...l, [k]: !l[k] }));

  const HeartBtn = ({ k }: { k: string }) => (
    <motion.button
      whileTap={{ scale: 0.8 }}
      onClick={() => toggleLike(k)}
      className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 shadow-sm dark:bg-white/10"
      aria-label="Add to wishlist"
    >
      <Heart className={cn("h-4 w-4", liked[k] ? "fill-rose-500 text-rose-500" : "text-slate-700 dark:text-slate-200")} />
    </motion.button>
  );

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#efeefa] dark:bg-[#090812]">
      <UserSidebar className="hidden lg:flex" />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <motion.header
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex h-[78px] shrink-0 items-center gap-4 px-5"
        >
          <div className="relative max-w-[590px] flex-1">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-800 dark:text-slate-200" />
            <Input
              placeholder="Search for products, brands and more..."
              className="h-[46px] rounded-full border-white bg-white pl-12 text-[15px] shadow-[0_4px_20px_rgba(90,70,170,0.08)] focus-visible:ring-violet-400/50 dark:border-white/10 dark:bg-[#12111f]"
            />
          </div>

          <div className="ml-auto flex items-center gap-5">
            <button
              onClick={() => setDark((d) => !d)}
              aria-label="Toggle theme"
              className="relative flex h-10 w-[76px] items-center justify-between rounded-full bg-slate-200/80 px-2.5 dark:bg-white/10"
            >
              <Sun className="h-5 w-5 text-slate-700 dark:text-slate-300" />
              <Moon className="h-5 w-5 text-slate-500" />
              <motion.span
                layout
                transition={{ type: "spring", stiffness: 500, damping: 32 }}
                className={cn(
                  "absolute top-1 flex h-8 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#7c4dff] to-[#4c2bc4] shadow-md",
                  dark ? "right-1" : "left-1"
                )}
              >
                {dark ? <Moon className="h-4 w-4 fill-white text-white" /> : <Sun className="h-4 w-4 text-white" />}
              </motion.span>
            </button>

            <button className="relative" aria-label="Notifications">
              <Bell className="h-6 w-6 text-slate-800 dark:text-slate-100" />
              <span className="absolute -right-2 -top-2 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-red-500 text-[11px] font-bold text-white">2</span>
            </button>
            <button className="relative" aria-label="Cart">
              <ShoppingCart className="h-6 w-6 text-slate-800 dark:text-slate-100" />
              <span className="absolute -right-2.5 -top-2.5 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-red-500 text-[11px] font-bold text-white">3</span>
            </button>
            <div className="flex items-center gap-2.5">
              <Avatar className="h-11 w-11 ring-2 ring-white dark:ring-white/10">
                <AvatarImage src="/avatar.jpg" alt="Rohan Gupta" />
                <AvatarFallback className="bg-violet-600 text-white">RG</AvatarFallback>
              </Avatar>
              <span className="hidden text-[14.5px] font-semibold text-slate-900 dark:text-white sm:block">Rohan Gupta ⌄</span>
            </div>
          </div>
        </motion.header>

        <main className="flex-1 space-y-4 overflow-y-auto px-5 pb-6">
          {/* Banner */}
          <motion.section
            variants={rise}
            initial="hidden"
            animate="show"
            custom={0}
            className="relative h-[188px] overflow-hidden rounded-[22px] border border-white/70 bg-gradient-to-r from-[#e9e1fb] via-[#d9cdf8] to-[#c3adf5] shadow-[0_8px_30px_rgba(110,70,220,0.18)] dark:border-white/10 dark:from-[#2a1a5e] dark:via-[#2b1b66] dark:to-[#3a1f8a]"
          >
            <div className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-white/40 blur-3xl dark:bg-violet-500/20" />
            <BannerArt />

            <button onClick={() => go(-1)} aria-label="Previous" className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg transition-transform hover:scale-110 dark:bg-[#1b1a2e]">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={() => go(1)} aria-label="Next" className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg transition-transform hover:scale-110 dark:bg-[#1b1a2e]">
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="relative z-[1] flex h-full items-center pl-[84px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.35 }}
                >
                  <h1 className="text-[34px] font-extrabold tracking-tight text-slate-950 dark:text-white">
                    {SLIDES[slide].title} <span className="inline-block origin-[70%_70%] animate-[wave_2s_ease-in-out_infinite]">👋</span>
                  </h1>
                  <p className="mt-1 text-[16px] text-slate-800 dark:text-slate-200">{SLIDES[slide].sub}</p>
                  <Button className="mt-4 h-11 rounded-xl bg-gradient-to-r from-[#3b1fa8] to-[#5b2bd9] px-6 text-[15.5px] font-semibold text-white shadow-[0_8px_20px_rgba(91,43,217,0.4)] transition-transform hover:scale-[1.03] hover:opacity-95">
                    {SLIDES[slide].cta} <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.section>

          {/* Stats */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-5">
            {STATS.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div key={s.title} variants={rise} initial="hidden" animate="show" custom={i + 1} whileHover={{ y: -4 }}>
                  <Card className={cn(cardCls, "relative h-[116px] overflow-hidden")}>
                    <div className="flex items-start gap-3 p-4">
                      <div className={cn("flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-white shadow-lg", s.grad)}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-[14.5px] text-slate-800 dark:text-slate-200">{s.title}</p>
                        <p className="text-[27px] font-bold leading-tight text-slate-950 dark:text-white">
                          <CountUp to={s.to} prefix={s.prefix} />
                        </p>
                        <p className="mt-1 flex items-center text-[13px] font-semibold text-emerald-500">
                          <ArrowUp className="mr-0.5 h-3.5 w-3.5" />
                          {s.delta}
                        </p>
                      </div>
                    </div>
                    <Sparkline data={s.data} color={s.color} id={`u-sp-${i}`} />
                    {s.title === "Reward Points" && (
                      <Gift className="absolute bottom-1 right-1 h-10 w-10 fill-orange-400 text-orange-200" strokeWidth={1.3} />
                    )}
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Content grid */}
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.75fr_1fr]">
            {/* Left column */}
            <div className="space-y-4">
              <motion.div variants={rise} initial="hidden" animate="show" custom={6}>
                <Card className={cn(cardCls, "p-5")}>
                  <SectionTitle
                    icon={<ShoppingBag className="h-7 w-7 fill-violet-500/20 text-violet-600" />}
                    title="My Recent Orders"
                    link="View All Orders"
                  />
                  <Table className="mt-3">
                    <TableHeader>
                      <TableRow className="border-0 bg-slate-100/90 hover:bg-slate-100/90 dark:bg-white/5 dark:hover:bg-white/5">
                        {["Order ID", "Product", "Amount", "Status", "Date", "Action"].map((h) => (
                          <TableHead key={h} className="h-8 text-center text-[12.5px] font-semibold text-slate-800 first:text-left dark:text-slate-200">
                            {h}
                          </TableHead>
                        ))}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {ORDERS.map((o, i) => {
                        const Icon = o.icon;
                        return (
                          <motion.tr
                            key={o.id}
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.7 + i * 0.07 }}
                            className="border-b border-slate-100 transition-colors hover:bg-violet-50/60 dark:border-white/5 dark:hover:bg-white/5"
                          >
                            <TableCell className="py-2 text-[13.5px] font-medium text-slate-900 dark:text-white">{o.id}</TableCell>
                            <TableCell className="py-2">
                              <Icon className="mx-auto h-7 w-7 text-slate-700 dark:text-slate-200" strokeWidth={1.4} />
                            </TableCell>
                            <TableCell className="py-2 text-center text-[13.5px] font-bold text-slate-900 dark:text-white">{o.amount}</TableCell>
                            <TableCell className="py-2 text-center">
                              <Badge className={cn("min-w-[88px] justify-center rounded-full border-0 py-0.5 text-[12.5px] font-medium shadow-none", STATUS[o.status])}>
                                {o.status}
                              </Badge>
                            </TableCell>
                            <TableCell className="py-2 text-center text-[13px] text-slate-800 dark:text-slate-200">{o.date}</TableCell>
                            <TableCell className="py-2 text-center">
                              <Button variant="outline" className="h-7 rounded-lg border-[#5b2bd9] px-4 text-[12.5px] font-semibold text-[#3b1fa8] hover:bg-[#5b2bd9] hover:text-white dark:text-violet-300">
                                {o.action}
                              </Button>
                            </TableCell>
                          </motion.tr>
                        );
                      })}
                    </TableBody>
                  </Table>
                </Card>
              </motion.div>

              <motion.div variants={rise} initial="hidden" animate="show" custom={7}>
                <Card className={cn(cardCls, "p-5")}>
                  <SectionTitle
                    icon={<Star className="h-7 w-7 fill-yellow-400 text-yellow-400" />}
                    title="Recommended For You"
                    link="View All"
                  />
                  <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {RECOMMENDED.map((p) => (
                      <motion.div
                        key={p.name}
                        whileHover={{ y: -5 }}
                        className="relative overflow-hidden rounded-xl border border-slate-100 bg-white p-0 shadow-sm dark:border-white/10 dark:bg-[#17162a]"
                      >
                        <HeartBtn k={p.name} />
                        <ProductArt icon={p.icon} tint={p.tint} className="h-[100px] w-full rounded-none" />
                        <div className="p-2.5">
                          <p className="truncate text-[13.5px] font-semibold text-slate-900 dark:text-white">{p.name}</p>
                          <p className="mt-0.5 flex items-center gap-1.5 text-[13.5px]">
                            <span className="font-bold text-slate-950 dark:text-white">{p.price}</span>
                            <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                            <span className="font-semibold text-orange-500">{p.rating}</span>
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            </div>

            {/* Right column */}
            <div className="space-y-4">
              <motion.div variants={rise} initial="hidden" animate="show" custom={6}>
                <Card className={cn(cardCls, "p-5")}>
                  <SectionTitle
                    icon={<Heart className="h-7 w-7 fill-pink-500 text-pink-500" />}
                    title="My Wishlist"
                    link="View All"
                  />
                  <div className="mt-3 grid grid-cols-3 gap-3">
                    {WISHLIST.map((p) => (
                      <motion.div
                        key={p.name}
                        whileHover={{ y: -5 }}
                        className="relative flex flex-col items-center rounded-xl border border-slate-100 bg-white p-2.5 text-center shadow-sm dark:border-white/10 dark:bg-[#17162a]"
                      >
                        <HeartBtn k={`w-${p.name}`} />
                        <ProductArt icon={p.icon} tint={p.tint} className="h-[96px] w-full" />
                        <p className="mt-2 min-h-[36px] text-[13px] font-semibold leading-tight text-slate-900 dark:text-white">{p.name}</p>
                        <p className="text-[13.5px] font-bold text-slate-950 dark:text-white">{p.price}</p>
                        <Button className="mt-2 h-8 w-full rounded-lg bg-[#3b1fa8] text-[12.5px] font-semibold text-white hover:bg-[#5b2bd9]">
                          Add to Cart
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </motion.div>

              <motion.div variants={rise} initial="hidden" animate="show" custom={7}>
                <Card className="relative gap-0 overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-[#3b1fa8] via-[#4a27c4] to-[#5b2bd9] p-5 text-white shadow-[0_12px_34px_rgba(70,40,190,0.45)]">
                  <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10 blur-2xl" />
                  <div className="relative flex items-center justify-between">
                    <h3 className="flex items-center gap-2.5 text-[19px] font-bold">
                      <User className="h-6 w-6 fill-white" /> Account Overview
                    </h3>
                    <button className="text-[12.5px] font-semibold">View Profile →</button>
                  </div>
                  <div className="relative mt-3 flex items-center gap-4">
                    <Avatar className="h-[92px] w-[92px] border-[3px] border-white shadow-xl">
                      <AvatarImage src="/avatar.jpg" alt="Rohan Gupta" />
                      <AvatarFallback className="bg-violet-500 text-2xl font-bold">RG</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <p className="flex flex-wrap items-center gap-1.5 text-[18px] font-bold">
                        Rohan Gupta
                        <span className="flex items-center gap-1 text-[12px] font-semibold text-yellow-300">
                          <Crown className="h-4 w-4 fill-yellow-400 text-yellow-400" /> Premium Member
                        </span>
                      </p>
                      <p className="flex items-center gap-2 text-[14px]"><Mail className="h-4 w-4" /> rohan@gmail.com</p>
                      <p className="flex items-center gap-2 text-[14px]"><Phone className="h-4 w-4" /> +91 98765 43210</p>
                    </div>
                  </div>
                  <Button className="absolute bottom-4 right-5 h-10 rounded-xl bg-white px-5 text-[14.5px] font-bold text-[#3b1fa8] shadow-lg transition-transform hover:scale-105 hover:bg-white">
                    Edit Profile
                  </Button>
                </Card>
              </motion.div>
            </div>
          </div>
        </main>
      </div>

      {/* wave keyframes for the 👋 */}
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