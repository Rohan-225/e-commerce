"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  Check,
  CircleHelp,
  CreditCard,
  Crown,
  Gift,
  Heart,
  History,
  Home,
  LogOut,
  MapPin,
  PackageOpen,
  Settings,
  ShoppingCart,
  Star,
  User,
  type LucideIcon,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Item = { label: string; icon: LucideIcon; badge?: number; badgeCls?: string };

const NAV: Item[] = [
  { label: "Dashboard", icon: Home },
  { label: "My Profile", icon: User },
  { label: "My Orders", icon: PackageOpen, badge: 5 },
  { label: "My Wishlist", icon: Heart },
  { label: "My Cart", icon: ShoppingCart, badge: 3 },
  { label: "My Addresses", icon: MapPin },
  { label: "Payments", icon: CreditCard },
  { label: "My Reviews", icon: Star },
  { label: "Notifications", icon: Bell, badge: 2, badgeCls: "bg-red-500" },
  { label: "Recently Viewed", icon: History },
  { label: "Help & Support", icon: CircleHelp },
  { label: "Account Settings", icon: Settings },
  { label: "Logout", icon: LogOut },
];

export default function UserSidebar({ className }: { className?: string }) {
  const [active, setActive] = useState("Dashboard");

  return (
    <aside
      className={cn(
        "relative flex h-full w-[262px] shrink-0 flex-col overflow-hidden rounded-r-[26px] bg-gradient-to-b from-[#3b1fa8] via-[#2a1580] to-[#1c0e5c] text-white shadow-[8px_0_40px_rgba(60,30,160,0.35)] dark:from-[#1f1060] dark:via-[#150a45] dark:to-[#0c0628]",
        className
      )}
    >
      {/* soft glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-fuchsia-500/20 blur-3xl" />

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative flex items-center gap-2.5 px-6 pt-5"
      >
        <ShoppingCart className="h-9 w-9 text-yellow-400" strokeWidth={2.2} />
        <div className="leading-none">
          <p className="text-[24px] font-extrabold tracking-tight">
            Shop<span className="text-yellow-400">Kart</span>
          </p>
          <p className="mt-1 text-[11.5px] text-slate-200">Your Shopping Partner</p>
        </div>
      </motion.div>

      {/* Profile */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="relative mt-3 flex flex-col items-center"
      >
        <div className="relative">
          <Avatar className="h-[86px] w-[86px] border-[3px] border-white shadow-xl">
            <AvatarImage src="/avatar.jpg" alt="Rohan Gupta" />
            <AvatarFallback className="bg-violet-500 text-2xl font-bold text-white">RG</AvatarFallback>
          </Avatar>
          <span className="absolute bottom-1 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 ring-2 ring-white">
            <Check className="h-3 w-3" strokeWidth={3} />
          </span>
        </div>
        <p className="mt-2 text-[17px] font-bold">Rohan Gupta</p>
        <p className="text-[12.5px] text-slate-200">rohan@gmail.com</p>
        <span className="mt-2 flex items-center gap-1.5 rounded-full border border-yellow-400/40 bg-[#1b0f55]/80 px-3 py-1 text-[12px] font-semibold text-yellow-300">
          <Crown className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" /> Premium Member
        </span>
      </motion.div>

      {/* Nav */}
      <nav className="relative mt-4 flex-1 space-y-0.5 overflow-y-auto px-2.5">
        {NAV.map(({ label, icon: Icon, badge, badgeCls }, i) => {
          const isActive = active === label;
          return (
            <motion.button
              key={label}
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.03 }}
              whileHover={{ x: isActive ? 0 : 4 }}
              onClick={() => setActive(label)}
              className={cn(
                "relative flex h-[40px] w-full items-center gap-3.5 rounded-xl px-4 text-left text-[14.5px] font-medium transition-colors",
                isActive ? "text-white" : "text-slate-100/90 hover:bg-white/10"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="user-nav-active"
                  className="absolute inset-0 rounded-xl border border-white/30 bg-gradient-to-r from-[#6d3df2] to-[#7c4dff] shadow-[0_8px_22px_rgba(109,61,242,0.55)]"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <Icon className={cn("relative h-[20px] w-[20px] shrink-0", isActive && "fill-white")} strokeWidth={1.8} />
              <span className={cn("relative flex-1 truncate", isActive && "text-[16px] font-semibold")}>{label}</span>
              {badge !== undefined && (
                <span
                  className={cn(
                    "relative flex h-[22px] min-w-[22px] items-center justify-center rounded-full px-1.5 text-[12px] font-bold",
                    badgeCls ?? "bg-[#7c4dff]"
                  )}
                >
                  {badge}
                </span>
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* Upgrade */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="relative m-3 overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#4a2bc4] to-[#2a1580] p-3.5"
      >
        <div className="flex items-center gap-1.5 text-[15px] font-bold text-yellow-300">
          <Crown className="h-5 w-5 fill-yellow-400 text-yellow-400" /> Upgrade to Premium
        </div>
        <p className="mt-1.5 max-w-[130px] text-[12px] leading-snug text-slate-100">
          Get exclusive offers &amp; extra benefits!
        </p>
        <Button className="mt-2.5 h-8 rounded-lg bg-yellow-400 px-3 text-[12.5px] font-bold text-[#2a1580] hover:bg-yellow-300">
          Go Premium <ArrowRight className="ml-1 h-3.5 w-3.5" />
        </Button>
        <motion.div
          animate={{ y: [0, -5, 0], rotate: [0, 3, 0] }}
          transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
          className="absolute -bottom-1 right-2"
        >
          <Gift className="h-[68px] w-[68px] fill-pink-500 text-pink-200" strokeWidth={1.2} />
        </motion.div>
      </motion.div>
    </aside>
  );
}