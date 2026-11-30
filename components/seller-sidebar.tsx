"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgePercent,
  BarChart3,
  Boxes,
  CircleHelp,
  Crown,
  Home,
  Layers,
  Package,
  PackageOpen,
  Plus,
  Settings,
  ShoppingCart,
  Star,
  Store,
  UserRound,
  Wallet,
  Landmark,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Item = { label: string; icon: LucideIcon; badge?: number };

const NAV: Item[] = [
  { label: "Dashboard", icon: Home },
  { label: "My Store", icon: Store },
  { label: "Add Product", icon: Plus },
  { label: "All Products", icon: Package },
  { label: "Categories", icon: Layers },
  { label: "Inventory", icon: Boxes },
  { label: "Orders", icon: PackageOpen, badge: 24 },
  { label: "Customers", icon: UserRound },
  { label: "Reviews & Ratings", icon: Star },
  { label: "Marketing & Coupons", icon: BadgePercent },
  { label: "Earnings & Wallet", icon: Wallet },
  { label: "Withdrawals", icon: Landmark },
  { label: "Sales Reports", icon: BarChart3 },
  { label: "Store Settings", icon: Settings },
  { label: "Help & Support", icon: CircleHelp },
];

export default function SellerSidebar({ className }: { className?: string }) {
  const [active, setActive] = useState("Dashboard");

  return (
    <aside
      className={cn(
        "relative flex h-full w-[260px] shrink-0 flex-col overflow-hidden bg-gradient-to-b from-[#032a1c] via-[#043a25] to-[#02301d] text-white dark:from-[#021710] dark:via-[#032216] dark:to-[#01130c]",
        className
      )}
    >
      <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative flex items-center gap-2.5 px-5 pb-1 pt-5"
      >
        <ShoppingCart className="h-10 w-10 text-yellow-400" strokeWidth={2.2} />
        <div className="leading-none">
          <p className="text-[25px] font-extrabold tracking-tight">
            Shop<span className="text-yellow-400">Kart</span>
          </p>
          <p className="mt-1 text-[13px] text-slate-200">Seller Panel</p>
        </div>
      </motion.div>

      {/* Nav */}
      <nav className="relative mt-3 flex-1 space-y-0.5 overflow-y-auto px-3">
        {NAV.map(({ label, icon: Icon, badge }, i) => {
          const isActive = active === label;
          return (
            <motion.button
              key={label}
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08 + i * 0.03 }}
              whileHover={{ x: isActive ? 0 : 4 }}
              onClick={() => setActive(label)}
              className={cn(
                "relative flex h-[42px] w-full items-center gap-3.5 rounded-xl px-4 text-left text-[14.5px] font-medium transition-colors",
                isActive ? "text-white" : "text-slate-100/90 hover:bg-white/10"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="seller-nav-active"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#10b95a] to-[#16a34a] shadow-[0_8px_22px_rgba(22,163,74,0.5)]"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <Icon className={cn("relative h-[21px] w-[21px] shrink-0", isActive && "fill-white")} strokeWidth={1.8} />
              <span className={cn("relative flex-1 truncate", isActive && "text-[16px] font-semibold")}>{label}</span>
              {badge !== undefined && (
                <span className="relative flex h-[22px] min-w-[26px] items-center justify-center rounded-full bg-red-500 px-1.5 text-[12px] font-bold">
                  {badge}
                </span>
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* Premium */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="relative m-3 rounded-2xl border border-white/15 bg-gradient-to-b from-[#0b4a2e]/80 to-[#06331f]/80 p-4"
      >
        <div className="flex items-center gap-2 text-[16.5px] font-bold text-yellow-300">
          <Crown className="h-6 w-6 fill-yellow-400 text-yellow-400" /> Premium Seller
        </div>
        <p className="mt-1.5 text-[13.5px] leading-snug text-slate-100">
          Grow your business
          <br />
          with ShopKart
        </p>
        <Button className="mt-3 h-10 w-full rounded-lg bg-gradient-to-r from-[#10b95a] to-[#16a34a] text-[14px] font-semibold text-white shadow-[0_6px_18px_rgba(22,163,74,0.45)] hover:opacity-90">
          Upgrade Plan <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      </motion.div>
    </aside>
  );
}