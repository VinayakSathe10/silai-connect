import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  HiOutlineHome, HiOutlineSparkles, HiOutlineCollection,
  HiOutlineHeart, HiOutlineClipboardList, HiOutlineCreditCard,
  HiOutlineUser, HiBell, HiQuestionMarkCircle, HiOutlineLogout,
  HiChevronRight, HiStar, HiOutlineScissors, HiLocationMarker,
  HiMenu, HiX,
} from "react-icons/hi";
import { MdOutlineTrackChanges } from "react-icons/md";



/* ─── DATA ─────────────────────────────────────────────── */
const NAV = [
  { icon: HiOutlineHome,          label: "Dashboard",      path: "/dashboard" },
  { icon: HiOutlineSparkles,      label: "AI Designer",    path: "/ai-designer" },
  { icon: HiOutlineCollection,    label: "Browse Designs", path: "/browse" },
  { icon: HiOutlineHeart,         label: "Favorites",      path: "/favorites" },
  { icon: HiOutlineClipboardList, label: "My Orders",      path: "/orders" },
  { icon: HiOutlineCreditCard,    label: "Wallet",         path: "/wallet" },
  { icon: MdOutlineTrackChanges,  label: "Track Order",    path: "/track" },
  { icon: HiOutlineUser,          label: "Profile",        path: "/profile" },
];

const TAILORS = [
  { name: "Anjali Tailors",  rating: 4.9, dist: "1.2 km", status: "Open", bg: "#EDE9FE", emoji: "👩‍🎨" },
  { name: "Radha Couture",   rating: 5.0, dist: "2.8 km", status: "Open", bg: "#FEF3C7", emoji: "👗" },
  { name: "Meera Stitching", rating: 4.8, dist: "3.1 km", status: "Open", bg: "#CCFBF1", emoji: "🧵" },
  { name: "Divya Designs",   rating: 4.7, dist: "4.5 km", status: "Busy", bg: "#E0E7FF", emoji: "✨" },
];

const DESIGNS = [
  { name: "Puff Sleeve Blouse",  price: "₹800",   orders: "104 orders", badge: "Trending", badgeC: "#7C5CFC", badgeBg: "#EDE9FE", emoji: "🌸", grad: "135deg, #F3EEFF 0%, #FCE7F3 100%" },
  { name: "Pearl Neck Blouse",   price: "₹1,200", orders: "60 orders",  badge: "New",      badgeC: "#6366F1", badgeBg: "#E0E7FF", emoji: "💎", grad: "135deg, #E0E7FF 0%, #EDE9FE 100%" },
  { name: "Embroidered Kurti",   price: "₹950",   orders: "37 orders",  badge: "Popular",  badgeC: "#EC4899", badgeBg: "#FCE7F3", emoji: "🪷", grad: "135deg, #FCE7F3 0%, #FDF2F8 100%" },
  { name: "Silk Saree Blouse",   price: "₹1,100", orders: "73 orders",  badge: "Festive",  badgeC: "#F59E0B", badgeBg: "#FEF3C7", emoji: "🌟", grad: "135deg, #FEF9C3 0%, #FEF3C7 100%" },
];

const STATS = [
  { label: "Active Orders",  value: "2",    sub: "In progress", icon: "📦", vColor: "#7C5CFC", bg: "#F5F3FF" },
  { label: "Completed",      value: "12",   sub: "All time",    icon: "✅", vColor: "#10B981", bg: "#ECFDF5" },
  { label: "Saved Designs",  value: "8",    sub: "In wishlist", icon: "❤️", vColor: "#EC4899", bg: "#FDF2F8" },
  { label: "Wallet",         value: "₹500", sub: "Available",   icon: "💰", vColor: "#F59E0B", bg: "#FFFBEB" },
];

const QUICK = [
  { label: "AI Design\nAssistant", emoji: "✨", bg: "#EDE9FE", c: "#7C5CFC" },
  { label: "Browse\nCatalog",      emoji: "🗂️", bg: "#ECFDF5", c: "#10B981" },
  { label: "Track\nOrder",         emoji: "📍", bg: "#E0F2FE", c: "#0EA5E9" },
  { label: "Find\nTailor",         emoji: "✂️", bg: "#FFFBEB", c: "#F59E0B" },
];

const ORDERS = [
  {
    id: "ORD-2024-001", name: "Designer Blouse with Pearl Work",
    tailor: "Anjali Tailors", eta: "2 days",
    status: "In Progress", sC: "#7C5CFC", sBg: "#EDE9FE",
    progress: 80, steps: ["Confirmed","Pickup","Stitching","Delivery"], done: 3,
    emoji: "💎", eBg: "#E0E7FF",
  },
  {
    id: "ORD-2024-002", name: "Simple Cotton Blouse",
    tailor: "Meera Stitching", eta: "8 days",
    status: "Pickup Scheduled", sC: "#0EA5E9", sBg: "#E0F2FE",
    progress: 20, steps: ["Confirmed","Pickup","Stitching","Delivery"], done: 1,
    emoji: "🌸", eBg: "#FCE7F3",
  },
];

const AI_PICKS = [
  { label: "Trending", emoji: "🌸", bg: "#FDF2F8" },
  { label: "Top Pick", emoji: "⭐", bg: "#FFFBEB" },
  { label: "Festive",  emoji: "🎉", bg: "#EDE9FE" },
];

/* ─── SIDEBAR ───────────────────────────────────────────── */
function Sidebar({ active, setActive, open, setOpen }) {
  const navigate = useNavigate();
  return (
    <>
      {/* Overlay (mobile) */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-30 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full z-40 flex flex-col
          bg-white border-r border-[#F0E8F8]
          transition-transform duration-300
          w-[148px]
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* Close btn mobile */}
        <button
          className="absolute top-3 right-3 lg:hidden text-gray-400 hover:text-gray-600"
          onClick={() => setOpen(false)}
        >
          <HiX size={18} />
        </button>

        {/* User */}
        <div className="flex flex-col items-center pt-6 pb-4 px-2 border-b border-[#F0E8F8]">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-[14px] shrink-0"
            style={{ background: "linear-gradient(135deg,#7C5CFC,#A855F7)" }}
          >
            PS
          </div>
          <p className="mt-2 text-[11.5px] font-bold text-[#1A1A1A] text-center leading-tight">
            Priya Sharma
          </p>
          <span className="mt-0.5 text-[10px] font-semibold text-[#F59E0B]">
            ⭐ Gold Member
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-2 px-1.5 space-y-0.5">
          {NAV.map(({ icon: Icon, label, path }) => {
            const on = active === path;
            return (
              <button
                key={path}
                onClick={() => { setActive(path); setOpen(false); }}
                className="w-full flex flex-col items-center gap-1 py-2.5 px-1 rounded-xl transition-all"
                style={{
                  background: on ? "#EDE9FE" : "transparent",
                  color:      on ? "#7C5CFC" : "#6B7280",
                }}
              >
                <Icon size={17} />
                <span className="text-[9.5px] font-medium text-center leading-tight">{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="px-1.5 pb-4 space-y-0.5 border-t border-[#F0E8F8] pt-2">
          <button className="relative w-full flex flex-col items-center gap-1 py-2 rounded-xl text-[#6B7280] hover:bg-gray-50 transition">
            <HiBell size={17} />
            <span className="text-[9.5px] font-medium">Notifications</span>
            <span className="absolute top-1.5 right-5 w-4 h-4 rounded-full bg-red-500 text-white text-[8px] flex items-center justify-center font-bold">2</span>
          </button>
          <button className="w-full flex flex-col items-center gap-1 py-2 rounded-xl text-[#6B7280] hover:bg-gray-50 transition">
            <HiQuestionMarkCircle size={17} />
            <span className="text-[9.5px] font-medium text-center leading-tight">Help & Support</span>
          </button>
          <button
            onClick={() => navigate("/login")}
            className="w-full flex flex-col items-center gap-1 py-2 rounded-xl text-red-400 hover:bg-red-50 transition"
          >
            <HiOutlineLogout size={17} />
            <span className="text-[9.5px] font-medium">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

/* ─── SECTION HEADER ───────────────────────────────────── */
function SectionHead({ title, link }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h2 className="text-[14px] sm:text-[15px] font-bold text-[#1A1A1A]">{title}</h2>
      <button className="text-[12px] sm:text-[13px] font-semibold text-[#7C5CFC] whitespace-nowrap">
        {link} →
      </button>
    </div>
  );
}

/* ─── MAIN DASHBOARD ───────────────────────────────────── */
export default function CustomerDashboard() {
  const [active, setActive] = useState("/dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      className="flex min-h-screen"
      style={{ background: "#FAF6FB", fontFamily: "'Poppins', sans-serif" }}
    >
      <Sidebar
        active={active}
        setActive={setActive}
        open={sidebarOpen}
        setOpen={setSidebarOpen}
      />

      {/* Main */}
      <div className="flex-1 flex flex-col min-h-screen lg:ml-[148px]">

        {/* Mobile topbar */}
        <div className="flex lg:hidden items-center justify-between px-4 py-3 bg-white border-b border-[#F0E8F8] sticky top-0 z-20">
          <button onClick={() => setSidebarOpen(true)}>
            <HiMenu size={22} className="text-[#374151]" />
          </button>
          <div className="flex items-center gap-1.5">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center"
              style={{ background: "linear-gradient(135deg,#8B5CF6,#C084FC)" }}
            >
              <HiOutlineScissors className="text-white text-[13px]" />
            </div>
            <span className="text-[15px] font-bold">
              <span className="text-[#7C5CFC]">Silai</span>
              <span className="text-[#C9A0F5]">Connect</span>
            </span>
          </div>
          <button className="relative">
            <HiBell size={20} className="text-[#374151]" />
            <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-red-500 text-white text-[7px] flex items-center justify-center font-bold">2</span>
          </button>
        </div>

        {/* Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-5 lg:py-6 overflow-y-auto">

          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-[20px] sm:text-[24px] lg:text-[26px] font-bold text-[#1A1A1A] leading-tight">
                Welcome back, Priya! 👋
              </h1>
              <p className="text-[12px] sm:text-[13px] text-[#9CA3AF] mt-0.5">
                Here's what's happening with your orders
              </p>
            </div>
            <div className="hidden lg:flex items-center gap-2 mt-1">
              <button className="relative w-9 h-9 rounded-full flex items-center justify-center hover:bg-purple-50 transition border border-[#F0E8F8]">
                <HiBell size={18} className="text-[#374151]" />
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
              </button>
              <button className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-purple-50 transition border border-[#F0E8F8]">
                <HiQuestionMarkCircle size={18} className="text-[#374151]" />
              </button>
            </div>
          </div>

          {/* Delivery bar */}
          <div
            className="flex items-center justify-between px-4 py-3 rounded-2xl mb-5 cursor-pointer hover:shadow-sm transition"
            style={{ background: "#fff", border: "1px solid #F0E8F8" }}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ background: "#EDE9FE" }}>
                <HiLocationMarker size={15} className="text-[#7C5CFC]" />
              </div>
              <div>
                <p className="text-[10px] text-[#9CA3AF] leading-none mb-0.5">Delivering to</p>
                <p className="text-[13px] sm:text-[13.5px] font-semibold text-[#1A1A1A] leading-none">
                  Indiranagar, Bangalore
                </p>
              </div>
            </div>
            <HiChevronRight size={16} className="text-[#9CA3AF]" />
          </div>

          {/* Nearby Tailors */}
          <SectionHead title="Nearby Tailors" link="See all" />
          <div className="flex gap-3 overflow-x-auto pb-2 mb-6 scrollbar-hide">
            {TAILORS.map((t) => (
              <div
                key={t.name}
                className="min-w-[100px] sm:min-w-[110px] flex flex-col items-center p-3 rounded-2xl cursor-pointer hover:shadow-md transition shrink-0"
                style={{ background: "#fff", border: "1px solid #F0E8F8" }}
              >
                <div
                  className="w-[44px] h-[44px] rounded-xl flex items-center justify-center text-[20px] mb-2"
                  style={{ background: t.bg }}
                >
                  {t.emoji}
                </div>
                <p className="text-[11px] font-semibold text-[#1A1A1A] text-center leading-tight mb-1">
                  {t.name}
                </p>
                <div className="flex items-center gap-0.5">
                  <HiStar size={10} className="text-yellow-400" />
                  <span className="text-[10px] text-[#374151]">{t.rating}</span>
                </div>
                <p className="text-[9.5px] text-[#9CA3AF] mt-0.5">{t.dist}</p>
                <span
                  className="mt-1.5 px-2 py-0.5 rounded-full text-[9px] font-semibold"
                  style={{
                    background: t.status === "Open" ? "#ECFDF5" : "#FEF3C7",
                    color:      t.status === "Open" ? "#10B981"  : "#F59E0B",
                  }}
                >
                  {t.status}
                </span>
              </div>
            ))}
            {/* Browse all */}
            <div
              className="min-w-[100px] sm:min-w-[110px] flex flex-col items-center justify-center p-3 rounded-2xl cursor-pointer hover:bg-purple-50 transition shrink-0 gap-2"
              style={{ border: "1.5px dashed #C4B5FD" }}
            >
              <HiOutlineScissors size={18} className="text-[#7C5CFC]" />
              <p className="text-[10.5px] font-semibold text-[#7C5CFC] text-center leading-tight">
                Browse All Tailors
              </p>
            </div>
          </div>

          {/* Trending Designs */}
          <SectionHead title="🔥 Trending Designs" link="See all" />
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 mb-6">
            {DESIGNS.map((d) => (
              <div
                key={d.name}
                className="rounded-2xl overflow-hidden cursor-pointer hover:shadow-md transition"
                style={{ background: "#fff", border: "1px solid #F0E8F8" }}
              >
                <div
                  className="h-[140px] sm:h-[160px] flex items-center justify-center text-[44px] sm:text-[52px]"
                  style={{ background: `linear-gradient(${d.grad})` }}
                >
                  {d.emoji}
                </div>
                <div className="px-3 py-2.5">
                  <span
                    className="inline-block text-[9.5px] font-semibold px-2 py-0.5 rounded-full mb-1.5"
                    style={{ background: d.badgeBg, color: d.badgeC }}
                  >
                    {d.badge}
                  </span>
                  <p className="text-[12.5px] sm:text-[13px] font-semibold text-[#1A1A1A] leading-tight">
                    {d.name}
                  </p>
                  <div className="flex items-center justify-between mt-1.5">
                    <span className="text-[13px] font-bold text-[#7C5CFC]">{d.price}</span>
                    <span className="text-[10.5px] text-[#9CA3AF]">{d.orders}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Promo banner */}
          <div
            className="flex items-center justify-between px-4 sm:px-5 py-3.5 rounded-2xl mb-5"
            style={{ background: "linear-gradient(135deg,#7C5CFC 0%,#EC4899 100%)" }}
          >
            <div className="flex items-center gap-3">
              <span className="text-[20px] sm:text-[22px]">🎁</span>
              <div>
                <p className="text-white font-bold text-[13px] sm:text-[14px] leading-tight">
                  20% off this weekend!
                </p>
                <p className="text-white/80 text-[11px] sm:text-[12px]">
                  Use code <span className="font-bold">WEEKEND20</span> · Expires Sunday
                </p>
              </div>
            </div>
            <button className="shrink-0 bg-white text-[#7C5CFC] text-[11.5px] sm:text-[12.5px] font-semibold px-3 sm:px-4 py-1.5 rounded-full hover:shadow transition">
              Shop Now
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-5">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="p-3.5 sm:p-4 rounded-2xl"
                style={{ background: "#fff", border: "1px solid #F0E8F8" }}
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[11px] sm:text-[11.5px] text-[#9CA3AF] font-medium leading-tight">
                    {s.label}
                  </p>
                  <span className="text-[15px]">{s.icon}</span>
                </div>
                <p className="text-[22px] sm:text-[24px] font-bold leading-none" style={{ color: s.vColor }}>
                  {s.value}
                </p>
                <p className="text-[10.5px] text-[#9CA3AF] mt-1">{s.sub}</p>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <p className="text-[10.5px] font-semibold text-[#9CA3AF] uppercase tracking-widest mb-2.5">
            Quick Actions
          </p>
          <div className="grid grid-cols-4 gap-2.5 sm:gap-4 mb-6">
            {QUICK.map((q) => (
              <button
                key={q.label}
                className="p-3 sm:p-4 rounded-2xl flex flex-col items-center gap-1.5 sm:gap-2 hover:shadow-md transition"
                style={{ background: q.bg, border: `1px solid ${q.c}20` }}
              >
                <span className="text-[20px] sm:text-[24px]">{q.emoji}</span>
                <span
                  className="text-[9.5px] sm:text-[11px] font-semibold text-center leading-tight whitespace-pre-line"
                  style={{ color: q.c }}
                >
                  {q.label}
                </span>
              </button>
            ))}
          </div>

          {/* Active Orders */}
          <SectionHead title="Active Orders" link="View all" />
          <div className="space-y-4 mb-6">
            {ORDERS.map((o) => (
              <div
                key={o.id}
                className="p-4 sm:p-5 rounded-2xl"
                style={{ background: "#fff", border: "1px solid #F0E8F8" }}
              >
                {/* Top row */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-[20px] shrink-0"
                      style={{ background: o.eBg }}
                    >
                      {o.emoji}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] sm:text-[14px] font-semibold text-[#1A1A1A] leading-tight truncate">
                        {o.name}
                      </p>
                      <p className="text-[10.5px] sm:text-[11.5px] text-[#9CA3AF] mt-0.5">
                        {o.tailor} · {o.id}
                      </p>
                      <p className="text-[10.5px] text-[#9CA3AF]">ETA: {o.eta}</p>
                    </div>
                  </div>
                  <span
                    className="shrink-0 text-[10px] sm:text-[11px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap"
                    style={{ background: o.sBg, color: o.sC }}
                  >
                    {o.status}
                  </span>
                </div>

                {/* Progress */}
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10.5px] text-[#9CA3AF]">Progress</span>
                  <span className="text-[10.5px] font-semibold text-[#7C5CFC]">{o.progress}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#F0E8F8] mb-3">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${o.progress}%`,
                      background: "linear-gradient(90deg,#7C5CFC,#A855F7)",
                    }}
                  />
                </div>

                {/* Steps */}
                <div className="flex gap-1.5 sm:gap-2 flex-wrap mb-4">
                  {o.steps.map((step, i) => (
                    <span
                      key={step}
                      className="text-[9.5px] sm:text-[10.5px] font-medium px-2 sm:px-2.5 py-0.5 rounded-full"
                      style={{
                        background: i < o.done ? "#EDE9FE" : "#F3F4F6",
                        color:      i < o.done ? "#7C5CFC" : "#9CA3AF",
                      }}
                    >
                      {i < o.done ? "✓ " : ""}{step}
                    </span>
                  ))}
                </div>

                {/* Track btn */}
                <button
                  className="w-full py-2.5 rounded-full text-white text-[13px] font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition"
                  style={{ background: "linear-gradient(135deg,#7C5CFC,#A855F7)" }}
                >
                  📍 Track Order
                </button>
              </div>
            ))}
          </div>

          {/* AI Picks */}
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[14px] sm:text-[15px] font-bold text-[#1A1A1A]">
              ⭐ AI Picks For You
            </h2>
            <button className="text-[12px] sm:text-[13px] font-semibold text-[#7C5CFC]">
              Ask AI →
            </button>
          </div>

          <div
            className="p-4 sm:p-5 rounded-2xl mb-8"
            style={{ background: "#fff", border: "1px solid #F0E8F8" }}
          >
            <div className="flex items-start sm:items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: "#EDE9FE" }}
                >
                  🤖
                </div>
                <div>
                  <p className="text-[12.5px] sm:text-[13px] font-semibold text-[#1A1A1A] leading-tight">
                    Based on your measurements & history
                  </p>
                  <p className="text-[11px] text-[#10B981] mt-0.5">
                    Showing designs perfect for your body type & style
                  </p>
                </div>
              </div>
              <button className="shrink-0 text-[12px] font-semibold text-[#7C5CFC]">
                Refine →
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {AI_PICKS.map((p) => (
                <div
                  key={p.label}
                  className="rounded-xl h-[110px] sm:h-[130px] flex flex-col items-center justify-center gap-2 cursor-pointer hover:shadow-sm transition"
                  style={{ background: p.bg }}
                >
                  <span
                    className="text-[9.5px] sm:text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full bg-white/80 text-[#374151]"
                  >
                    {p.label}
                  </span>
                  <span className="text-[30px] sm:text-[36px]">{p.emoji}</span>
                </div>
              ))}
            </div>
          </div>

        </main>

        {/* Mobile bottom nav */}
        <nav
          className="lg:hidden sticky bottom-0 bg-white border-t border-[#F0E8F8] grid grid-cols-5 z-20"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          {NAV.slice(0, 5).map(({ icon: Icon, label, path }) => {
            const on = active === path;
            return (
              <button
                key={path}
                onClick={() => setActive(path)}
                className="flex flex-col items-center justify-center py-2.5 gap-0.5 transition"
                style={{ color: on ? "#7C5CFC" : "#9CA3AF" }}
              >
                <Icon size={19} />
                <span className="text-[9px] font-medium">{label.split(" ")[0]}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}