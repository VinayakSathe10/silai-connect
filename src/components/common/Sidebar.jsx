// import { useNavigate, useLocation } from "react-router-dom";
// import {
//   HiX,
//   HiBell,
//   HiQuestionMarkCircle,
//   HiOutlineLogout,
// } from "react-icons/hi";
// import { NAV } from "../../data/dashboardData";

// export default function Sidebar({ open, setOpen }) {
//   const navigate = useNavigate();
//   const location = useLocation();

//   return (
//     <>
//       {open && (
//         <div
//           className="fixed inset-0 bg-black/30 z-30 lg:hidden"
//           onClick={() => setOpen(false)}
//         />
//       )}

//       <aside
//         className={`
//           fixed top-0 left-0 h-full z-40 flex flex-col
//           bg-white border-r border-[#F0E8F8]
//           transition-transform duration-300
//           w-80
//           ${open ? "translate-x-0" : "-translate-x-full"}
//           lg:translate-x-0
//         `}
//       >
//         {/* Mobile Close Button */}
//         <button
//           className="absolute top-3 right-3 lg:hidden text-gray-400 hover:text-gray-600"
//           onClick={() => setOpen(false)}
//         >
//           <HiX size={18} />
//         </button>

//         {/* Profile */}
//         <div className="flex flex-col items-center pt-6 pb-4 px-4 border-b border-[#F0E8F8]">
//           <div
//             className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-xl"
//             style={{
//               background: "linear-gradient(135deg,#7C5CFC,#A855F7)",
//             }}
//           >
//             PS
//           </div>

//           <p className="mt-2 text-sm font-bold text-[#1A1A1A]">
//             Priya Sharma
//           </p>

//           <span className="mt-1 text-xs font-semibold text-[#F59E0B]">
//             ⭐ Gold Member
//           </span>
//         </div>

//         {/* Navigation */}
//         <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
//           {NAV.map(({ icon: Icon, label, path }) => {
//             const active = location.pathname === path;

//             return (
//               <button
//                 key={path}
//                 onClick={() => {
//                   navigate(path);
//                   setOpen(false);
//                 }}
//                 className="w-full flex items-center gap-3 py-2.5 px-3 rounded-xl transition-all duration-200"
//                 style={{
//                   background: active ? "#EDE9FE" : "transparent",
//                   color: active ? "#7C5CFC" : "#6B7280",
//                 }}
//               >
//                 <Icon size={18} />
//                 <span className="text-sm font-medium">{label}</span>
//               </button>
//             );
//           })}
//         </nav>

//         {/* Bottom Buttons */}
//         <div className="px-3 pb-4 pt-3 border-t border-[#F0E8F8] space-y-1">
//           <button
//             onClick={() => navigate("/notifications")}
//             className="relative w-full flex items-center gap-3 py-2.5 px-3 rounded-xl text-[#6B7280] hover:bg-gray-50 transition"
//           >
//             <HiBell size={18} />
//             <span className="text-sm font-medium">Notifications</span>

//             <span className="absolute top-1.5 right-4 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-bold">
//               2
//             </span>
//           </button>

//           <button
//             onClick={() => navigate("/help")}
//             className="w-full flex items-center gap-3 py-2.5 px-3 rounded-xl text-[#6B7280] hover:bg-gray-50 transition"
//           >
//             <HiQuestionMarkCircle size={18} />
//             <span className="text-sm font-medium">Help & Support</span>
//           </button>

//           <button
//             onClick={() => navigate("/login")}
//             className="w-full flex items-center gap-3 py-2.5 px-3 rounded-xl text-red-500 hover:bg-red-50 transition"
//           >
//             <HiOutlineLogout size={18} />
//             <span className="text-sm font-medium">Logout</span>
//           </button>
//         </div>
//       </aside>
//     </>
//   );
// }



import { useNavigate } from "react-router-dom";
import { 
  HiHome, 
  HiSparkles, 
  HiSearch, 
  HiHeart, 
  HiClipboardList, 
  HiCreditCard,  // Changed from HiWallet to HiCreditCard
  HiLocationMarker, 
  HiUser, 
  HiBell, 
  HiQuestionMarkCircle, 
  HiLogout 
} from "react-icons/hi";

const Sidebar = ({ active, setActive, open, setOpen }) => {
  const navigate = useNavigate();

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: <HiHome size={20} />, path: "/dashboard" },
    { id: "ai-designer", label: "AI Designer", icon: <HiSparkles size={20} />, path: "/ai-designer" },
    { id: "browse", label: "Browse Designs", icon: <HiSearch size={20} />, path: "/browse" },
    { id: "favorites", label: "Favorites", icon: <HiHeart size={20} />, path: "/trending-designs" },
    { id: "orders", label: "My Orders", icon: <HiClipboardList size={20} />, path: "/orders" },
    { 
      id: "wallet", 
      label: "Wallet", 
      icon: <HiCreditCard size={20} />,  // Using HiCreditCard instead
      path: "/profile",
      state: { from: "wallet" }
    },
    { id: "track", label: "Track Order", icon: <HiLocationMarker size={20} />, path: "/track" },
    { id: "profile", label: "Profile", icon: <HiUser size={20} />, path: "/profile" },
  ];

  const handleNavigation = (item) => {
    setActive(item.id);
    setOpen(false);
    if (item.state) {
      navigate(item.path, { state: item.state });
    } else {
      navigate(item.path);
    }
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex flex-col w-[220px] h-screen bg-white border-r border-[#F0E8F8] fixed left-0 top-0 z-40">
        {/* Logo */}
        <div className="p-6 border-b border-[#F0E8F8]">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🧵</span>
            <span className="text-xl font-bold text-[#7C3AED]">SilaiConnect</span>
          </div>
        </div>

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto py-4 px-3">
          <div className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigation(item)}
                className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  active === item.id
                    ? "bg-[#F3E8FF] text-[#7C3AED]"
                    : "text-[#6B7280] hover:bg-gray-50 hover:text-[#7C3AED]"
                }`}
              >
                <span className="flex-shrink-0">{item.icon}</span>
                <span className="truncate">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-[#F0E8F8] p-4 space-y-1">
          <button className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-[#6B7280] hover:bg-gray-50 transition">
            <HiBell size={20} />
            <span>Notifications</span>
          </button>
          <button className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-[#6B7280] hover:bg-gray-50 transition">
            <HiQuestionMarkCircle size={20} />
            <span>Help & Support</span>
          </button>
          <button className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition">
            <HiLogout size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Mobile Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-50 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 w-[280px] bg-white shadow-2xl z-50 transform transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-[#F0E8F8]">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🧵</span>
            <span className="text-xl font-bold text-[#7C3AED]">SilaiConnect</span>
          </div>
        </div>

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto py-4 px-3">
          <div className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigation(item)}
                className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  active === item.id
                    ? "bg-[#F3E8FF] text-[#7C3AED]"
                    : "text-[#6B7280] hover:bg-gray-50 hover:text-[#7C3AED]"
                }`}
              >
                <span className="flex-shrink-0">{item.icon}</span>
                <span className="truncate">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-[#F0E8F8] p-4 space-y-1">
          <button className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-[#6B7280] hover:bg-gray-50 transition">
            <HiBell size={20} />
            <span>Notifications</span>
          </button>
          <button className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-[#6B7280] hover:bg-gray-50 transition">
            <HiQuestionMarkCircle size={20} />
            <span>Help & Support</span>
          </button>
          <button className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition">
            <HiLogout size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;