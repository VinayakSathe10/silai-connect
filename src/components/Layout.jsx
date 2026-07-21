import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  HiOutlineHome, HiOutlineSparkles, HiOutlineCollection,
  HiOutlineHeart, HiOutlineClipboardList, HiOutlineCreditCard,
  HiOutlineUser, HiBell, HiQuestionMarkCircle, HiOutlineLogout,
  HiOutlineScissors, HiMenu, HiX,
} from "react-icons/hi";
import { MdOutlineTrackChanges } from "react-icons/md";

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

function Sidebar({ open, setOpen }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/30 z-30 lg:hidden" onClick={() => setOpen(false)} />
      )}
      <aside className={`fixed top-0 left-0 h-full z-40 flex flex-col bg-white border-r border-[#F0E8F8] w-[148px] transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}>
        <button className="absolute top-3 right-3 lg:hidden text-gray-400" onClick={() => setOpen(false)}>
          <HiX size={18} />
        </button>

        {/* User */}
        <div className="flex flex-col items-center pt-6 pb-4 px-2 border-b border-[#F0E8F8]">
          <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-[14px]" style={{ background: "linear-gradient(135deg,#7C5CFC,#A855F7)" }}>PS</div>
          <p className="mt-2 text-[11.5px] font-bold text-[#1A1A1A] text-center leading-tight">Priya Sharma</p>
          <span className="mt-0.5 text-[10px] font-semibold text-[#F59E0B]">⭐ Gold Member</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-2 px-1.5 space-y-0.5">
          {NAV.map(({ icon: Icon, label, path }) => {
            const on = location.pathname === path;
            return (
              <button key={path} onClick={() => { navigate(path); setOpen(false); }}
                className="w-full flex flex-col items-center gap-1 py-2.5 px-1 rounded-xl transition-all"
                style={{ background: on ? "#EDE9FE" : "transparent", color: on ? "#7C5CFC" : "#6B7280" }}>
                <Icon size={17} />
                <span className="text-[9.5px] font-medium text-center leading-tight">{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="px-1.5 pb-4 space-y-0.5 border-t border-[#F0E8F8] pt-2">
          <button onClick={() => navigate("/notifications")} className="relative w-full flex flex-col items-center gap-1 py-2 rounded-xl text-[#6B7280] hover:bg-gray-50 transition">
            <HiBell size={17} />
            <span className="text-[9.5px] font-medium">Notifications</span>
            <span className="absolute top-1.5 right-5 w-4 h-4 rounded-full bg-red-500 text-white text-[8px] flex items-center justify-center font-bold">2</span>
          </button>
          <button onClick={() => navigate("/help")} className="w-full flex flex-col items-center gap-1 py-2 rounded-xl text-[#6B7280] hover:bg-gray-50 transition">
            <HiQuestionMarkCircle size={17} />
            <span className="text-[9.5px] font-medium text-center leading-tight">Help & Support</span>
          </button>
          <button onClick={() => navigate("/login")} className="w-full flex flex-col items-center gap-1 py-2 rounded-xl text-red-400 hover:bg-red-50 transition">
            <HiOutlineLogout size={17} />
            <span className="text-[9.5px] font-medium">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="flex min-h-screen" style={{ background: "#FAF6FB", fontFamily: "'Poppins',sans-serif" }}>
      <Sidebar open={open} setOpen={setOpen} />
      <div className="flex-1 flex flex-col lg:ml-[148px]">
        {/* Mobile topbar */}
        <div className="flex lg:hidden items-center justify-between px-4 py-3 bg-white border-b border-[#F0E8F8] sticky top-0 z-20">
          <button onClick={() => setOpen(true)}><HiMenu size={22} className="text-[#374151]" /></button>
          <div className="flex items-center gap-1.5">
            <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg,#8B5CF6,#C084FC)" }}>
              <HiOutlineScissors className="text-white text-[13px]" />
            </div>
            <span className="text-[15px] font-bold"><span className="text-[#7C5CFC]">Silai</span><span className="text-[#C9A0F5]">Connect</span></span>
          </div>
          <button onClick={() => navigate("/notifications")} className="relative">
            <HiBell size={20} className="text-[#374151]" />
            <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-red-500 text-white text-[7px] flex items-center justify-center font-bold">2</span>
          </button>
        </div>

        <main className="flex-1 overflow-y-auto">{children}</main>

        {/* Mobile bottom nav */}
        <nav className="lg:hidden sticky bottom-0 bg-white border-t border-[#F0E8F8] grid grid-cols-5 z-20" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
          {NAV.slice(0, 5).map(({ icon: Icon, label, path }) => {
            const on = location.pathname === path;
            return (
              <button key={path} onClick={() => navigate(path)} className="flex flex-col items-center justify-center py-2.5 gap-0.5 transition" style={{ color: on ? "#7C5CFC" : "#9CA3AF" }}>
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