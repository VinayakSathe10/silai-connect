// import { HiX, HiBell, HiQuestionMarkCircle, HiOutlineLogout } from "react-icons/hi";
// import { NAV } from "../../data/dashboardData";

// export default function Sidebar({ active, setActive, open, setOpen }) {
//   const navigate = useNavigate();
  
//   return (
//     <>
//       {/* Overlay (mobile) */}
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
//           w-[148px]
//           ${open ? "translate-x-0" : "-translate-x-full"}
//           lg:translate-x-0
//         `}
//       >
//         {/* Close btn mobile */}
//         <button
//           className="absolute top-3 right-3 lg:hidden text-gray-400 hover:text-gray-600"
//           onClick={() => setOpen(false)}
//         >
//           <HiX size={18} />
//         </button>

//         {/* User */}
//         <div className="flex flex-col items-center pt-6 pb-4 px-2 border-b border-[#F0E8F8]">
//           <div
//             className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-[14px] shrink-0"
//             style={{ background: "linear-gradient(135deg,#7C5CFC,#A855F7)" }}
//           >
//             PS
//           </div>
//           <p className="mt-2 text-[11.5px] font-bold text-[#1A1A1A] text-center leading-tight">
//             Priya Sharma
//           </p>
//           <span className="mt-0.5 text-[10px] font-semibold text-[#F59E0B]">
//             ⭐ Gold Member
//           </span>
//         </div>

//         {/* Nav */}
//         <nav className="flex-1 overflow-y-auto py-2 px-1.5 space-y-0.5">
//           {NAV.map(({ icon: Icon, label, path }) => {
//             const on = active === path;
//             return (
//               <button
//                 key={path}
//                 onClick={() => { setActive(path); setOpen(false); }}
//                 className="w-full flex flex-col items-center gap-1 py-2.5 px-1 rounded-xl transition-all"
//                 style={{
//                   background: on ? "#EDE9FE" : "transparent",
//                   color:      on ? "#7C5CFC" : "#6B7280",
//                 }}
//               >
//                 <Icon size={17} />
//                 <span className="text-[9.5px] font-medium text-center leading-tight">{label}</span>
//               </button>
//             );
//           })}
//         </nav>

//         {/* Bottom */}
//         <div className="px-1.5 pb-4 space-y-0.5 border-t border-[#F0E8F8] pt-2">
//           <button className="relative w-full flex flex-col items-center gap-1 py-2 rounded-xl text-[#6B7280] hover:bg-gray-50 transition">
//             <HiBell size={17} />
//             <span className="text-[9.5px] font-medium">Notifications</span>
//             <span className="absolute top-1.5 right-5 w-4 h-4 rounded-full bg-red-500 text-white text-[8px] flex items-center justify-center font-bold">2</span>
//           </button>
//           <button className="w-full flex flex-col items-center gap-1 py-2 rounded-xl text-[#6B7280] hover:bg-gray-50 transition">
//             <HiQuestionMarkCircle size={17} />
//             <span className="text-[9.5px] font-medium text-center leading-tight">Help & Support</span>
//           </button>
//           <button
//             onClick={() => navigate("/login")}
//             className="w-full flex flex-col items-center gap-1 py-2 rounded-xl text-red-400 hover:bg-red-50 transition"
//           >
//             <HiOutlineLogout size={17} />
//             <span className="text-[9.5px] font-medium">Logout</span>
//           </button>
//         </div>
//       </aside>
//     </>
//   );
// }

// import { useNavigate } from "react-router-dom"; // ← Add this import
// import { HiX, HiBell, HiQuestionMarkCircle, HiOutlineLogout } from "react-icons/hi";
// import { NAV } from "../../data/dashboardData";

// export default function Sidebar({ active, setActive, open, setOpen }) {
//   const navigate = useNavigate(); // ← Now this works
  
//   return (
//     <>
//       {/* Overlay (mobile) */}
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
//           w-[148px]
//           ${open ? "translate-x-0" : "-translate-x-full"}
//           lg:translate-x-0
//         `}
//       >
//         {/* Close btn mobile */}
//         <button
//           className="absolute top-3 right-3 lg:hidden text-gray-400 hover:text-gray-600"
//           onClick={() => setOpen(false)}
//         >
//           <HiX size={18} />
//         </button>

//         {/* User */}
//         <div className="flex flex-col items-center pt-6 pb-4 px-2 border-b border-[#F0E8F8]">
//           <div
//             className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-[14px] shrink-0"
//             style={{ background: "linear-gradient(135deg,#7C5CFC,#A855F7)" }}
//           >
//             PS
//           </div>
//           <p className="mt-2 text-[11.5px] font-bold text-[#1A1A1A] text-center leading-tight">
//             Priya Sharma
//           </p>
//           <span className="mt-0.5 text-[10px] font-semibold text-[#F59E0B]">
//             ⭐ Gold Member
//           </span>
//         </div>

//         {/* Nav */}
//         <nav className="flex-1 overflow-y-auto py-2 px-1.5 space-y-0.5">
//           {NAV.map(({ icon: Icon, label, path }) => {
//             const on = active === path;
//             return (
//               <button
//                 key={path}
//                 onClick={() => { setActive(path); setOpen(false); }}
//                 className="w-full flex flex-col items-center gap-1 py-2.5 px-1 rounded-xl transition-all"
//                 style={{
//                   background: on ? "#EDE9FE" : "transparent",
//                   color:      on ? "#7C5CFC" : "#6B7280",
//                 }}
//               >
//                 <Icon size={17} />
//                 <span className="text-[9.5px] font-medium text-center leading-tight">{label}</span>
//               </button>
//             );
//           })}
//         </nav>

//         {/* Bottom */}
//         <div className="px-1.5 pb-4 space-y-0.5 border-t border-[#F0E8F8] pt-2">
//           <button className="relative w-full flex flex-col items-center gap-1 py-2 rounded-xl text-[#6B7280] hover:bg-gray-50 transition">
//             <HiBell size={17} />
//             <span className="text-[9.5px] font-medium">Notifications</span>
//             <span className="absolute top-1.5 right-5 w-4 h-4 rounded-full bg-red-500 text-white text-[8px] flex items-center justify-center font-bold">2</span>
//           </button>
//           <button className="w-full flex flex-col items-center gap-1 py-2 rounded-xl text-[#6B7280] hover:bg-gray-50 transition">
//             <HiQuestionMarkCircle size={17} />
//             <span className="text-[9.5px] font-medium text-center leading-tight">Help & Support</span>
//           </button>
//           <button
//             onClick={() => navigate("/login")}
//             className="w-full flex flex-col items-center gap-1 py-2 rounded-xl text-red-400 hover:bg-red-50 transition"
//           >
//             <HiOutlineLogout size={17} />
//             <span className="text-[9.5px] font-medium">Logout</span>
//           </button>
//         </div>
//       </aside>
//     </>
//   );
// }

import { useNavigate } from "react-router-dom";
import { HiX, HiBell, HiQuestionMarkCircle, HiOutlineLogout } from "react-icons/hi";
import { NAV } from "../../data/dashboardData";

export default function Sidebar({ active, setActive, open, setOpen }) {
  const navigate = useNavigate();

  return (
    <>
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
            w-80
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        <button
          className="absolute top-3 right-3 lg:hidden text-gray-400 hover:text-gray-600"
          onClick={() => setOpen(false)}
        >
          <HiX size={18} />
        </button>

        <div className="flex flex-col items-center pt-6 pb-4 px-4 border-b border-[#F0E8F8]">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-xl shrink-0"
            style={{ background: "linear-gradient(135deg,#7C5CFC,#A855F7)" }}
          >
            PS
          </div>
          <p className="mt-2 text-sm font-bold text-[#1A1A1A] text-center">
            Priya Sharma
          </p>
          <span className="mt-0.5 text-xs font-semibold text-[#F59E0B]">
            ⭐ Gold Member
          </span>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {NAV.map(({ icon: Icon, label, path }) => {
            const on = active === path;
            return (
              <button
                key={path}
                onClick={() => { setActive(path); setOpen(false); }}
                className="w-full flex items-center gap-3 py-2.5 px-3 rounded-xl transition-all"
                style={{
                  background: on ? "#EDE9FE" : "transparent",
                  color: on ? "#7C5CFC" : "#6B7280",
                }}
              >
                <Icon size={18} />
                <span className="text-sm font-medium">{label}</span>
              </button>
            );
          })}
        </nav>

        <div className="px-3 pb-4 space-y-1 border-t border-[#F0E8F8] pt-3">
          <button className="relative w-full flex items-center gap-3 py-2.5 px-3 rounded-xl text-[#6B7280] hover:bg-gray-50 transition">
            <HiBell size={18} />
            <span className="text-sm font-medium">Notifications</span>
            <span className="absolute top-1.5 right-4 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-bold">
              2
            </span>
          </button>
          <button className="w-full flex items-center gap-3 py-2.5 px-3 rounded-xl text-[#6B7280] hover:bg-gray-50 transition">
            <HiQuestionMarkCircle size={18} />
            <span className="text-sm font-medium">Help & Support</span>
          </button>
          <button
            onClick={() => navigate("/login")}
            className="w-full flex items-center gap-3 py-2.5 px-3 rounded-xl text-red-400 hover:bg-red-50 transition"
          >
            <HiOutlineLogout size={18} />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}