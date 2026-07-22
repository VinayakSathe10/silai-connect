// import { useState } from "react";
// import Layout from "../components/Layout";
// import { HiArrowLeft, HiPencil, HiChevronRight } from "react-icons/hi";
// import { useNavigate } from "react-router-dom";

// const SAVED = [
//   { name:"Boat Neck Blouse",   price:"₹950",  emoji:"⭐", grad:"135deg,#FEF9C3,#FEF3C7" },
//   { name:"Bridal Embroidered", price:"₹2,500",emoji:"✨", grad:"135deg,#F3F0FF,#EDE9FE" },
//   { name:"Backless Party",     price:"₹1,400",emoji:"💎", grad:"135deg,#E0E7FF,#EDE9FE" },
//   { name:"Puff Sleeve Modern", price:"₹850",  emoji:"🌸", grad:"135deg,#FCE7F3,#FDF2F8" },
// ];

// const TABS = ["Overview","Measurements","Addresses","Wallet","Settings"];

// const MENU = [
//   { emoji:"📋", label:"Order History",     sub:"View all past orders",    path:"/orders" },
//   { emoji:"📍", label:"Order Tracking",    sub:"Track active orders",     path:"/track" },
//   { emoji:"🌐", label:"Refer & Earn",      sub:"Get ₹200 per referral",   path:"/refer" },
//   { emoji:"❓", label:"Support Center",    sub:"Help, FAQs, Chat",        path:"/help" },
//   { emoji:"🔒", label:"Privacy & Security",sub:"Manage your account security", path:"/privacy" },
//   { emoji:"🔴", label:"Logout",            sub:"Sign out of your account",path:"/login", red:true },
// ];

// export default function ProfilePage() {
//   const [tab, setTab] = useState("Overview");
//   const navigate = useNavigate();

//   return (
//     <Layout>
//       <div className="p-4 sm:p-6 max-w-[820px] mx-auto">
//         {/* Header */}
//         <div className="flex items-center gap-3 mb-5">
//           <button onClick={() => navigate(-1)} className="text-[#6B7280] hover:text-[#7C5CFC]"><HiArrowLeft size={20} /></button>
//           <h1 className="text-[18px] sm:text-[20px] font-bold text-[#1A1A1A]">My Profile</h1>
//         </div>

//         {/* Profile card */}
//         <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F0E8F8] mb-4">
//           <div className="flex items-start justify-between">
//             <div className="flex items-center gap-3">
//               <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-[22px] font-bold relative" style={{ background: "linear-gradient(135deg,#7C5CFC,#A855F7)" }}>
//                 P
//                 <span className="absolute -bottom-1 -right-1 text-[14px]">⭐</span>
//               </div>
//               <div>
//                 <h2 className="text-[16px] font-bold text-[#1A1A1A]">Priya Sharma</h2>
//                 <p className="text-[12px] text-[#6B7280]">priya.sharma@gmail.com</p>
//                 <p className="text-[12px] text-[#6B7280]">+91 98765 43210</p>
//                 <div className="flex items-center gap-3 mt-1">
//                   <span className="text-[11px] text-[#6B7280]">📦 14 orders</span>
//                   <span className="text-[11px] text-[#10B981]">✓ Member since 2024</span>
//                 </div>
//               </div>
//             </div>
//             <button className="text-[#9CA3AF] hover:text-[#7C5CFC] transition"><HiPencil size={18} /></button>
//           </div>

//           {/* Stats */}
//           <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-[#F0E8F8]">
//             {[["📦","14","Orders"],["❤️","8","Saved"],["💰","₹500","Wallet"]].map(([icon,val,label]) => (
//               <div key={label} className="flex flex-col items-center gap-0.5">
//                 <span className="text-[16px]">{icon}</span>
//                 <span className="text-[16px] font-bold text-[#7C5CFC]">{val}</span>
//                 <span className="text-[11px] text-[#9CA3AF]">{label}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Tabs */}
//         <div className="flex gap-1 mb-5 overflow-x-auto pb-1">
//           {TABS.map((t) => (
//             <button key={t} onClick={() => setTab(t)}
//               className="px-3.5 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap transition"
//               style={tab === t ? { background: "linear-gradient(135deg,#7C5CFC,#A855F7)", color: "#fff" } : { background: "#fff", color: "#6B7280", border: "1px solid #E4E4E7" }}>
//               {t}
//             </button>
//           ))}
//         </div>

//         {tab === "Overview" && (
//           <>
//             {/* Saved Designs */}
//             <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F0E8F8] mb-4">
//               <div className="flex items-center justify-between mb-4">
//                 <h3 className="text-[14px] font-bold text-[#1A1A1A]">Saved Designs</h3>
//                 <button className="text-[12.5px] font-semibold text-[#7C5CFC]">Browse More</button>
//               </div>
//               <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
//                 {SAVED.map((d) => (
//                   <div key={d.name} className="rounded-2xl overflow-hidden cursor-pointer hover:shadow-md transition">
//                     <div className="h-[100px] sm:h-[120px] flex items-center justify-center text-[36px]" style={{ background: `linear-gradient(${d.grad})` }}>{d.emoji}</div>
//                     <div className="py-2">
//                       <p className="text-[11.5px] font-semibold text-[#1A1A1A] leading-tight">{d.name}</p>
//                       <p className="text-[11.5px] font-bold text-[#7C5CFC] mt-0.5">{d.price}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Menu */}
//             <div className="bg-white rounded-2xl border border-[#F0E8F8] overflow-hidden">
//               {MENU.map((m, i) => (
//                 <button key={m.label} onClick={() => navigate(m.path)}
//                   className="w-full flex items-center justify-between px-4 sm:px-5 py-3.5 hover:bg-gray-50 transition"
//                   style={{ borderTop: i > 0 ? "1px solid #F0E8F8" : "none" }}>
//                   <div className="flex items-center gap-3">
//                     <span className="text-[18px]">{m.emoji}</span>
//                     <div className="text-left">
//                       <p className={`text-[13px] font-semibold ${m.red ? "text-red-500" : "text-[#1A1A1A]"}`}>{m.label}</p>
//                       <p className="text-[11px] text-[#9CA3AF]">{m.sub}</p>
//                     </div>
//                   </div>
//                   <HiChevronRight size={16} className="text-[#9CA3AF]" />
//                 </button>
//               ))}
//             </div>
//           </>
//         )}

//         {tab === "Measurements" && (
//           <div className="bg-white rounded-2xl p-5 border border-[#F0E8F8]">
//             <h3 className="text-[14px] font-bold text-[#1A1A1A] mb-4">Your Measurements</h3>
//             <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 mb-5">
//               {[["Bust","36\""],["Waist","30\""],["Shoulder","14\""],["Length","15\""],["Armhole","17\""]].map(([l,v]) => (
//                 <div key={l} className="text-center p-3 rounded-xl" style={{ background: "#F5F3FF" }}>
//                   <p className="text-[10.5px] text-[#9CA3AF] mb-1">{l}</p>
//                   <p className="text-[16px] font-bold text-[#7C5CFC]">{v}</p>
//                 </div>
//               ))}
//             </div>
//             <button className="w-full py-2.5 rounded-full border-2 border-[#7C5CFC] text-[#7C5CFC] text-[13px] font-semibold hover:bg-[#EDE9FE] transition">Update Measurements</button>
//           </div>
//         )}
//       </div>
//     </Layout>
//   );
// }





import { useState } from "react";
import Layout from "../components/Layout";
import { HiArrowLeft, HiPencil, HiChevronRight } from "react-icons/hi";
import { useNavigate } from "react-router-dom";

const SAVED = [
  { name:"Boat Neck Blouse",   price:"₹950",  emoji:"⭐", grad:"135deg,#FEF9C3,#FEF3C7" },
  { name:"Bridal Embroidered", price:"₹2,500",emoji:"✨", grad:"135deg,#F3F0FF,#EDE9FE" },
  { name:"Backless Party",     price:"₹1,400",emoji:"💎", grad:"135deg,#E0E7FF,#EDE9FE" },
  { name:"Puff Sleeve Modern", price:"₹850",  emoji:"🌸", grad:"135deg,#FCE7F3,#FDF2F8" },
];

const TABS = ["Overview","Measurements","Addresses","Wallet","Settings"];

const MENU = [
  { emoji:"📋", label:"Order History",     sub:"View all past orders",    path:"/orders" },
  { emoji:"📍", label:"Order Tracking",    sub:"Track active orders",     path:"/track" },
  { emoji:"🌐", label:"Refer & Earn",      sub:"Get ₹200 per referral",   path:"/refer" },
  { emoji:"❓", label:"Support Center",    sub:"Help, FAQs, Chat",        path:"/help" },
  { emoji:"🔒", label:"Privacy & Security",sub:"Manage your account security", path:"/privacy" },
  { emoji:"🔴", label:"Logout",            sub:"Sign out of your account",path:"/login", red:true },
];

/* Compact, centered profile card. Widths are set with inline style (not just
   Tailwind arbitrary classes) so sizing is guaranteed even if the host
   project's Tailwind content-glob/purge config doesn't pick up bracket
   classes like max-w-[720px]. */
function ProfileCard() {
  const [hover, setHover] = useState(false);

  return (
    <div
      className="mx-auto border mb-4 transition-shadow"
      style={{
        width: "100%",
        maxWidth: 720,
        background: "#fff",
        borderRadius: 20,
        borderColor: "#F0E8F8",
        padding: "16px",
        boxShadow: hover
          ? "0 2px 6px rgba(16,24,40,0.08)"
          : "0 1px 3px rgba(16,24,40,0.05)",
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center" style={{ gap: 12 }}>
          <div
            className="flex items-center justify-center text-white font-bold relative shrink-0"
            style={{
              width: 52,
              height: 52,
              borderRadius: 16,
              background: "linear-gradient(135deg,#7C5CFC,#A855F7)",
              fontSize: 18,
            }}
          >
            P
            <span className="absolute" style={{ bottom: -4, right: -4, fontSize: 12 }}>⭐</span>
          </div>
          <div>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: "#1A1A1A", lineHeight: 1.2, margin: 0 }}>
              Priya Sharma
            </h2>
            <p style={{ fontSize: 12, color: "#6B7280", margin: "2px 0 0" }}>priya.sharma@gmail.com</p>
            <p style={{ fontSize: 12, color: "#6B7280", margin: 0 }}>+91 98765 43210</p>
            <div className="flex items-center" style={{ gap: 12, marginTop: 4 }}>
              <span style={{ fontSize: 11, color: "#6B7280" }}>📦 14 orders</span>
              <span style={{ fontSize: 11, color: "#10B981" }}>✓ Member since 2024</span>
            </div>
          </div>
        </div>
        <button
          aria-label="Edit profile"
          className="hover:text-[#7C5CFC] transition shrink-0"
          style={{ color: "#9CA3AF", background: "none", border: "none", cursor: "pointer", padding: 4 }}
        >
          <HiPencil size={16} />
        </button>
      </div>

      <div
        className="grid grid-cols-3"
        style={{ gap: 8, marginTop: 16, paddingTop: 16, borderTop: "1px solid #F0E8F8" }}
      >
        {[["📦","14","Orders"],["❤️","8","Saved"],["💰","₹500","Wallet"]].map(([icon,val,label]) => (
          <div key={label} className="flex flex-col items-center" style={{ gap: 2 }}>
            <span style={{ fontSize: 16, lineHeight: 1 }}>{icon}</span>
            <span style={{ fontSize: 16, fontWeight: 700, color: "#7C5CFC", lineHeight: 1 }}>{val}</span>
            <span style={{ fontSize: 11, color: "#9CA3AF" }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const [tab, setTab] = useState("Overview");
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="p-4 sm:p-6 max-w-[820px] mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <button onClick={() => navigate(-1)} className="text-[#6B7280] hover:text-[#7C5CFC]"><HiArrowLeft size={20} /></button>
          <h1 className="text-[18px] sm:text-[20px] font-bold text-[#1A1A1A]">My Profile</h1>
        </div>

        {/* Compact, centered profile card */}
        <ProfileCard />

        {/* Tabs */}
        <div className="flex gap-1 mb-5 overflow-x-auto pb-1">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className="px-3.5 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap transition"
              style={tab === t ? { background: "linear-gradient(135deg,#7C5CFC,#A855F7)", color: "#fff" } : { background: "#fff", color: "#6B7280", border: "1px solid #E4E4E7" }}>
              {t}
            </button>
          ))}
        </div>

        {tab === "Overview" && (
          <>
            {/* Saved Designs */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F0E8F8] mb-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[14px] font-bold text-[#1A1A1A]">Saved Designs</h3>
                <button className="text-[12.5px] font-semibold text-[#7C5CFC]">Browse More</button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {SAVED.map((d) => (
                  <div key={d.name} className="rounded-2xl overflow-hidden cursor-pointer hover:shadow-md transition">
                    <div className="h-[100px] sm:h-[120px] flex items-center justify-center text-[36px]" style={{ background: `linear-gradient(${d.grad})` }}>{d.emoji}</div>
                    <div className="py-2">
                      <p className="text-[11.5px] font-semibold text-[#1A1A1A] leading-tight">{d.name}</p>
                      <p className="text-[11.5px] font-bold text-[#7C5CFC] mt-0.5">{d.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Menu */}
            <div className="bg-white rounded-2xl border border-[#F0E8F8] overflow-hidden">
              {MENU.map((m, i) => (
                <button key={m.label} onClick={() => navigate(m.path)}
                  className="w-full flex items-center justify-between px-4 sm:px-5 py-3.5 hover:bg-gray-50 transition"
                  style={{ borderTop: i > 0 ? "1px solid #F0E8F8" : "none" }}>
                  <div className="flex items-center gap-3">
                    <span className="text-[18px]">{m.emoji}</span>
                    <div className="text-left">
                      <p className={`text-[13px] font-semibold ${m.red ? "text-red-500" : "text-[#1A1A1A]"}`}>{m.label}</p>
                      <p className="text-[11px] text-[#9CA3AF]">{m.sub}</p>
                    </div>
                  </div>
                  <HiChevronRight size={16} className="text-[#9CA3AF]" />
                </button>
              ))}
            </div>
          </>
        )}

        {tab === "Measurements" && (
          <div className="bg-white rounded-2xl p-5 border border-[#F0E8F8]">
            <h3 className="text-[14px] font-bold text-[#1A1A1A] mb-4">Your Measurements</h3>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 mb-5">
              {[["Bust","36\""],["Waist","30\""],["Shoulder","14\""],["Length","15\""],["Armhole","17\""]].map(([l,v]) => (
                <div key={l} className="text-center p-3 rounded-xl" style={{ background: "#F5F3FF" }}>
                  <p className="text-[10.5px] text-[#9CA3AF] mb-1">{l}</p>
                  <p className="text-[16px] font-bold text-[#7C5CFC]">{v}</p>
                </div>
              ))}
            </div>
            <button className="w-full py-2.5 rounded-full border-2 border-[#7C5CFC] text-[#7C5CFC] text-[13px] font-semibold hover:bg-[#EDE9FE] transition">Update Measurements</button>
          </div>
        )}
      </div>
    </Layout>
  );
}