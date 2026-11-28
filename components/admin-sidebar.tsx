"use client";

import { useState } from "react";
import {
  ArrowRight,
  BadgePercent,
  BarChart3,
  Boxes,
  ChevronDown,
  ChevronRight,
  Crown,
  FileText,
  Home,
  Layers,
  Megaphone,
  Package,
  Settings,
  ShoppingCart,
  Tag,
  UserRound,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  icon: LucideIcon;
  badge?: string;
  hasChildren?: boolean;
};

const NAV: NavItem[] = [
  { label: "Dashboard", icon: Home },
  { label: "Orders", icon: ShoppingCart, badge: "124" },
  { label: "Products", icon: Package, hasChildren: true },
  { label: "Categories", icon: Layers },
  { label: "Brands", icon: Megaphone },
  { label: "Sellers", icon: Users, hasChildren: true },
  { label: "Customers", icon: UserRound },
  { label: "Inventory", icon: Boxes, hasChildren: true },
  { label: "Marketing", icon: BadgePercent, hasChildren: true },
  { label: "Coupons & Offers", icon: Tag },
  { label: "Payments", icon: Wallet },
  { label: "Reports & Analytics", icon: BarChart3 },
  { label: "Content (CMS)", icon: FileText, hasChildren: true },
  { label: "Settings", icon: Settings, hasChildren: true },
];

export default function AdminSidebar({ className }: { className?: string }) {
  const [active, setActive] = useState("Dashboard");

  return (
    <aside
      className={cn(
        "flex h-full w-[250px] shrink-0 flex-col bg-gradient-to-b from-[#0a0b2b] via-[#0f0d36] to-[#1c0f4d] text-slate-200 dark:from-[#04040a] dark:via-[#07060f] dark:to-[#190a45]",
        className
      )}
    >
      {/* Logo */}
      <div className="flex h-[68px] items-center gap-2.5 px-5">
        <ShoppingCart className="h-9 w-9 fill-yellow-400/20 text-yellow-400" strokeWidth={2.2} />
        <div className="leading-none">
          <p className="text-[22px] font-extrabold tracking-tight text-white">ShopKart</p>
          <p className="mt-1 text-[13px] font-medium text-slate-300">Admin Panel</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="mt-3 flex-1 space-y-1 overflow-y-auto px-3 pb-3">
        {NAV.map(({ label, icon: Icon, badge, hasChildren }) => {
          const isActive = active === label;
          return (
            <button
              key={label}
              onClick={() => setActive(label)}
              className={cn(
                "flex h-[41px] w-full items-center gap-3 rounded-lg px-3 text-left text-[14.5px] font-medium transition-colors",
                isActive
                  ? "bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] text-white shadow-[0_6px_18px_rgba(124,58,237,0.45)]"
                  : "text-slate-200 hover:bg-white/5"
              )}
            >
              <Icon className="h-[19px] w-[19px] shrink-0" strokeWidth={1.8} />
              <span className="flex-1 truncate">{label}</span>
              {badge && (
                <span className="rounded-full bg-[#7c3aed] px-2 py-0.5 text-[12px] font-semibold text-white">
                  {badge}
                </span>
              )}
              {hasChildren && <ChevronDown className="h-4 w-4 text-slate-400" />}
              {isActive && <ChevronRight className="h-4 w-4" />}
            </button>
          );
        })}
      </nav>

      {/* Premium card */}
      {/* <div className="m-3 rounded-2xl border border-white/10 bg-gradient-to-b from-[#1a1450]/70 to-[#14103d]/70 p-4">
        <div className="flex items-center gap-2 text-white">
          <Crown className="h-6 w-6 fill-yellow-400 text-yellow-400" />
          <span className="text-[16px] font-semibold">Premium Admin</span>
        </div>
        <p className="mt-2 text-[13.5px] leading-snug text-slate-300">
          Manage your marketplace efficiently
        </p>
        <Button className="mt-3 h-10 w-full rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] text-[14px] font-semibold text-white shadow-[0_6px_18px_rgba(124,58,237,0.5)] hover:opacity-90">
          Upgrade Now <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      </div> */}
    </aside>
  );
}