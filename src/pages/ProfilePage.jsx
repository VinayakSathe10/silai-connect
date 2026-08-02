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

// /* Compact, centered profile card. Widths are set with inline style (not just
//    Tailwind arbitrary classes) so sizing is guaranteed even if the host
//    project's Tailwind content-glob/purge config doesn't pick up bracket
//    classes like max-w-[720px]. */
// function ProfileCard() {
//   const [hover, setHover] = useState(false);

//   return (
//     <div
//       className="mx-auto border mb-4 transition-shadow"
//       style={{
//         width: "100%",
//         maxWidth: 720,
//         background: "#fff",
//         borderRadius: 20,
//         borderColor: "#F0E8F8",
//         padding: "16px",
//         boxShadow: hover
//           ? "0 2px 6px rgba(16,24,40,0.08)"
//           : "0 1px 3px rgba(16,24,40,0.05)",
//       }}
//       onMouseEnter={() => setHover(true)}
//       onMouseLeave={() => setHover(false)}
//     >
//       <div className="flex items-start justify-between gap-3">
//         <div className="flex items-center" style={{ gap: 12 }}>
//           <div
//             className="flex items-center justify-center text-white font-bold relative shrink-0"
//             style={{
//               width: 52,
//               height: 52,
//               borderRadius: 16,
//               background: "linear-gradient(135deg,#7C5CFC,#A855F7)",
//               fontSize: 18,
//             }}
//           >
//             P
//             <span className="absolute" style={{ bottom: -4, right: -4, fontSize: 12 }}>⭐</span>
//           </div>
//           <div>
//             <h2 style={{ fontSize: 16, fontWeight: 700, color: "#1A1A1A", lineHeight: 1.2, margin: 0 }}>
//               Priya Sharma
//             </h2>
//             <p style={{ fontSize: 12, color: "#6B7280", margin: "2px 0 0" }}>priya.sharma@gmail.com</p>
//             <p style={{ fontSize: 12, color: "#6B7280", margin: 0 }}>+91 98765 43210</p>
//             <div className="flex items-center" style={{ gap: 12, marginTop: 4 }}>
//               <span style={{ fontSize: 11, color: "#6B7280" }}>📦 14 orders</span>
//               <span style={{ fontSize: 11, color: "#10B981" }}>✓ Member since 2024</span>
//             </div>
//           </div>
//         </div>
//         <button
//           aria-label="Edit profile"
//           className="hover:text-[#7C5CFC] transition shrink-0"
//           style={{ color: "#9CA3AF", background: "none", border: "none", cursor: "pointer", padding: 4 }}
//         >
//           <HiPencil size={16} />
//         </button>
//       </div>

//       <div
//         className="grid grid-cols-3"
//         style={{ gap: 8, marginTop: 16, paddingTop: 16, borderTop: "1px solid #F0E8F8" }}
//       >
//         {[["📦","14","Orders"],["❤️","8","Saved"],["💰","₹500","Wallet"]].map(([icon,val,label]) => (
//           <div key={label} className="flex flex-col items-center" style={{ gap: 2 }}>
//             <span style={{ fontSize: 16, lineHeight: 1 }}>{icon}</span>
//             <span style={{ fontSize: 16, fontWeight: 700, color: "#7C5CFC", lineHeight: 1 }}>{val}</span>
//             <span style={{ fontSize: 11, color: "#9CA3AF" }}>{label}</span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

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

//         {/* Compact, centered profile card */}
//         <ProfileCard />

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



// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { HiArrowLeft, HiUser, HiMail, HiPhone, HiMapPin, HiCreditCard, HiShieldCheck, HiPencil } from "react-icons/hi";

// export default function ProfilePage() {
//   const navigate = useNavigate();
//   const [isEditing, setIsEditing] = useState(false);
//   const [profile, setProfile] = useState({
//     name: "Priya Sharma",
//     email: "priya@gmail.com",
//     phone: "+91 98765 43210",
//     address: "42, Indiranagar, Bangalore - 560038",
//     membership: "Gold Member",
//     walletBalance: "₹500"
//   });

//   const [formData, setFormData] = useState(profile);

//   const handleSave = () => {
//     setProfile(formData);
//     setIsEditing(false);
//   };

//   return (
//     <div className="min-h-screen bg-[#FAF6FB]">
//       {/* Header */}
//       <div className="sticky top-0 z-40 bg-[#FAF6FB] shadow-sm">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4">
//           <div className="flex items-center gap-3">
//             <button 
//               onClick={() => navigate(-1)} 
//               className="p-2 hover:bg-gray-100 rounded-full transition"
//             >
//               <HiArrowLeft size={20} />
//             </button>
//             <h1 className="text-xl sm:text-2xl font-bold text-[#1A1A1A]">Profile</h1>
//           </div>
//         </div>
//       </div>

//       <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
//         {/* Profile Card */}
//         <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
//           <div className="flex items-center gap-4">
//             <div className="w-20 h-20 rounded-full bg-[#F3E8FF] flex items-center justify-center text-3xl">
//               👤
//             </div>
//             <div className="flex-1">
//               <h2 className="text-xl font-bold text-[#1A1A1A]">{profile.name}</h2>
//               <span className="inline-block text-xs font-semibold text-[#7C3AED] bg-[#F3E8FF] px-3 py-1 rounded-full mt-1">
//                 {profile.membership}
//               </span>
//             </div>
//             <button 
//               onClick={() => setIsEditing(!isEditing)}
//               className="flex items-center gap-2 px-4 py-2 text-[#7C3AED] border border-[#7C3AED] rounded-xl font-medium hover:bg-[#F3E8FF] transition"
//             >
//               <HiPencil size={16} /> {isEditing ? 'Cancel' : 'Edit'}
//             </button>
//           </div>
//         </div>

//         {/* Wallet Section */}
//         <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mt-6">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-3">
//               <div className="w-10 h-10 rounded-xl bg-[#FFFBEB] flex items-center justify-center text-xl">
//                 💳
//               </div>
//               <div>
//                 <h3 className="font-semibold text-[#1A1A1A]">Wallet Balance</h3>
//                 <p className="text-sm text-gray-500">Available balance</p>
//               </div>
//             </div>
//             <span className="text-2xl font-bold text-[#F59E0B]">{profile.walletBalance}</span>
//           </div>
//         </div>

//         {/* Profile Details */}
//         <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mt-6">
//           <h3 className="font-semibold text-[#1A1A1A] text-lg mb-4">Personal Information</h3>
          
//           <div className="space-y-4">
//             {/* Name */}
//             <div className="flex items-start gap-3">
//               <HiUser className="text-gray-400 mt-1" size={18} />
//               <div className="flex-1">
//                 <label className="text-xs text-gray-500 font-medium">Full Name</label>
//                 {isEditing ? (
//                   <input
//                     type="text"
//                     value={formData.name}
//                     onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                     className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-[#7C3AED] text-sm"
//                   />
//                 ) : (
//                   <p className="text-sm font-medium text-[#1A1A1A] mt-1">{profile.name}</p>
//                 )}
//               </div>
//             </div>

//             {/* Email */}
//             <div className="flex items-start gap-3">
//               <HiMail className="text-gray-400 mt-1" size={18} />
//               <div className="flex-1">
//                 <label className="text-xs text-gray-500 font-medium">Email Address</label>
//                 {isEditing ? (
//                   <input
//                     type="email"
//                     value={formData.email}
//                     onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                     className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-[#7C3AED] text-sm"
//                   />
//                 ) : (
//                   <p className="text-sm font-medium text-[#1A1A1A] mt-1">{profile.email}</p>
//                 )}
//               </div>
//             </div>

//             {/* Phone */}
//             <div className="flex items-start gap-3">
//               <HiPhone className="text-gray-400 mt-1" size={18} />
//               <div className="flex-1">
//                 <label className="text-xs text-gray-500 font-medium">Phone Number</label>
//                 {isEditing ? (
//                   <input
//                     type="tel"
//                     value={formData.phone}
//                     onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
//                     className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-[#7C3AED] text-sm"
//                   />
//                 ) : (
//                   <p className="text-sm font-medium text-[#1A1A1A] mt-1">{profile.phone}</p>
//                 )}
//               </div>
//             </div>

//             {/* Address */}
//             <div className="flex items-start gap-3">
//               <HiMapPin className="text-gray-400 mt-1" size={18} />
//               <div className="flex-1">
//                 <label className="text-xs text-gray-500 font-medium">Address</label>
//                 {isEditing ? (
//                   <textarea
//                     value={formData.address}
//                     onChange={(e) => setFormData({ ...formData, address: e.target.value })}
//                     className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-[#7C3AED] text-sm resize-none"
//                     rows={2}
//                   />
//                 ) : (
//                   <p className="text-sm font-medium text-[#1A1A1A] mt-1">{profile.address}</p>
//                 )}
//               </div>
//             </div>
//           </div>

//           {isEditing && (
//             <div className="flex gap-3 mt-6 pt-6 border-t border-gray-100">
//               <button
//                 onClick={handleSave}
//                 className="flex-1 px-4 py-2.5 bg-[#7C3AED] text-white rounded-xl font-medium hover:bg-[#6D28D9] transition"
//               >
//                 Save Changes
//               </button>
//               <button
//                 onClick={() => {
//                   setIsEditing(false);
//                   setFormData(profile);
//                 }}
//                 className="px-6 py-2.5 border border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition"
//               >
//                 Cancel
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Account Settings */}
//         <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mt-6">
//           <h3 className="font-semibold text-[#1A1A1A] text-lg mb-4">Account Settings</h3>
          
//           <div className="space-y-3">
//             <button className="flex items-center justify-between w-full p-3 hover:bg-gray-50 rounded-xl transition">
//               <div className="flex items-center gap-3">
//                 <HiShieldCheck className="text-gray-400" size={18} />
//                 <span className="text-sm font-medium text-[#1A1A1A]">Change Password</span>
//               </div>
//               <span className="text-gray-400">→</span>
//             </button>
//             <button className="flex items-center justify-between w-full p-3 hover:bg-gray-50 rounded-xl transition">
//               <div className="flex items-center gap-3">
//                 <HiCreditCard className="text-gray-400" size={18} />
//                 <span className="text-sm font-medium text-[#1A1A1A]">Payment Methods</span>
//               </div>
//               <span className="text-gray-400">→</span>
//             </button>
//             <button className="flex items-center justify-between w-full p-3 hover:bg-gray-50 rounded-xl transition border-t border-gray-100 pt-3">
//               <div className="flex items-center gap-3">
//                 <span className="text-red-500">🚪</span>
//                 <span className="text-sm font-medium text-red-500">Logout</span>
//               </div>
//               <span className="text-gray-400">→</span>
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { 
  HiArrowLeft, 
  HiUser, 
  HiMail, 
  HiPhone, 
  HiLocationMarker,
  HiCreditCard, 
  HiShieldCheck, 
  HiPencil,
  HiCurrencyRupee,
  HiLogout
} from "react-icons/hi";

export default function ProfilePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Priya Sharma",
    email: "priya@gmail.com",
    phone: "+91 98765 43210",
    address: "42, Indiranagar, Bangalore - 560038",
    membership: "Gold Member",
    walletBalance: "₹500"
  });

  const [formData, setFormData] = useState(profile);

  // Check if navigated from wallet
  useEffect(() => {
    if (location.state?.from === "wallet") {
      // Highlight wallet section
      setTimeout(() => {
        const walletSection = document.getElementById('wallet-section');
        if (walletSection) {
          walletSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
          walletSection.style.borderColor = '#7C3AED';
          walletSection.style.borderWidth = '2px';
          walletSection.style.boxShadow = '0 0 30px rgba(124, 58, 237, 0.25)';
          walletSection.style.transition = 'all 0.5s ease';
          
          // Add a pulsing animation
          let pulseCount = 0;
          const pulseInterval = setInterval(() => {
            if (pulseCount >= 3) {
              clearInterval(pulseInterval);
              walletSection.style.borderColor = '';
              walletSection.style.borderWidth = '';
              walletSection.style.boxShadow = '';
              return;
            }
            walletSection.style.transform = pulseCount % 2 === 0 ? 'scale(1.02)' : 'scale(1)';
            pulseCount++;
          }, 500);
        }
      }, 300);
    }
  }, [location]);

  const handleSave = () => {
    setProfile(formData);
    setIsEditing(false);
  };

  const handleLogout = () => {
    // Add logout logic here
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#FAF6FB]">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-[#FAF6FB] shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => navigate(-1)} 
                className="p-2 hover:bg-gray-100 rounded-full transition"
              >
                <HiArrowLeft size={20} />
              </button>
              <h1 className="text-xl sm:text-2xl font-bold text-[#1A1A1A]">Profile</h1>
            </div>
            <span className="text-xs text-gray-400">silaiconnect.in</span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
        {/* Profile Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-[#F3E8FF] flex items-center justify-center text-3xl font-bold text-[#7C3AED]">
              {profile.name.charAt(0)}
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-[#1A1A1A]">{profile.name}</h2>
              <span className="inline-block text-xs font-semibold text-[#7C3AED] bg-[#F3E8FF] px-3 py-1 rounded-full mt-1">
                {profile.membership}
              </span>
            </div>
            <button 
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center gap-2 px-4 py-2 text-[#7C3AED] border border-[#7C3AED] rounded-xl font-medium hover:bg-[#F3E8FF] transition"
            >
              <HiPencil size={16} /> {isEditing ? 'Cancel' : 'Edit'}
            </button>
          </div>
        </div>

        {/* Wallet Section */}
        <div 
          id="wallet-section" 
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mt-6 transition-all duration-500 cursor-pointer hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FFFBEB] flex items-center justify-center text-xl">
                <HiCurrencyRupee className="text-[#F59E0B]" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-[#1A1A1A]">Wallet Balance</h3>
                <p className="text-sm text-gray-500">Available balance</p>
              </div>
            </div>
            <span className="text-2xl font-bold text-[#F59E0B]">{profile.walletBalance}</span>
          </div>
        </div>

        {/* Profile Details */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mt-6">
          <h3 className="font-semibold text-[#1A1A1A] text-lg mb-4">Personal Information</h3>
          
          <div className="space-y-4">
            {/* Name */}
            <div className="flex items-start gap-3">
              <HiUser className="text-gray-400 mt-1" size={18} />
              <div className="flex-1">
                <label className="text-xs text-gray-500 font-medium">Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 text-sm transition"
                  />
                ) : (
                  <p className="text-sm font-medium text-[#1A1A1A] mt-1">{profile.name}</p>
                )}
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-3">
              <HiMail className="text-gray-400 mt-1" size={18} />
              <div className="flex-1">
                <label className="text-xs text-gray-500 font-medium">Email Address</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 text-sm transition"
                  />
                ) : (
                  <p className="text-sm font-medium text-[#1A1A1A] mt-1">{profile.email}</p>
                )}
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-3">
              <HiPhone className="text-gray-400 mt-1" size={18} />
              <div className="flex-1">
                <label className="text-xs text-gray-500 font-medium">Phone Number</label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 text-sm transition"
                  />
                ) : (
                  <p className="text-sm font-medium text-[#1A1A1A] mt-1">{profile.phone}</p>
                )}
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-3">
              <HiLocationMarker className="text-gray-400 mt-1" size={18} />
              <div className="flex-1">
                <label className="text-xs text-gray-500 font-medium">Address</label>
                {isEditing ? (
                  <textarea
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 text-sm resize-none transition"
                    rows={2}
                  />
                ) : (
                  <p className="text-sm font-medium text-[#1A1A1A] mt-1">{profile.address}</p>
                )}
              </div>
            </div>
          </div>

          {isEditing && (
            <div className="flex gap-3 mt-6 pt-6 border-t border-gray-100">
              <button
                onClick={handleSave}
                className="flex-1 px-4 py-2.5 bg-[#7C3AED] text-white rounded-xl font-medium hover:bg-[#6D28D9] transition shadow-md hover:shadow-lg"
              >
                Save Changes
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setFormData(profile);
                }}
                className="px-6 py-2.5 border border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {/* Account Settings */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mt-6">
          <h3 className="font-semibold text-[#1A1A1A] text-lg mb-4">Account Settings</h3>
          
          <div className="space-y-3">
            <button className="flex items-center justify-between w-full p-3 hover:bg-gray-50 rounded-xl transition group">
              <div className="flex items-center gap-3">
                <HiShieldCheck className="text-gray-400 group-hover:text-[#7C3AED] transition" size={18} />
                <span className="text-sm font-medium text-[#1A1A1A]">Change Password</span>
              </div>
              <span className="text-gray-400 group-hover:translate-x-1 transition">→</span>
            </button>
            <button className="flex items-center justify-between w-full p-3 hover:bg-gray-50 rounded-xl transition group">
              <div className="flex items-center gap-3">
                <HiCreditCard className="text-gray-400 group-hover:text-[#7C3AED] transition" size={18} />
                <span className="text-sm font-medium text-[#1A1A1A]">Payment Methods</span>
              </div>
              <span className="text-gray-400 group-hover:translate-x-1 transition">→</span>
            </button>
            <button 
              onClick={handleLogout}
              className="flex items-center justify-between w-full p-3 hover:bg-red-50 rounded-xl transition group border-t border-gray-100 pt-3"
            >
              <div className="flex items-center gap-3">
                <HiLogout className="text-red-500" size={18} />
                <span className="text-sm font-medium text-red-500">Logout</span>
              </div>
              <span className="text-gray-400 group-hover:translate-x-1 transition">→</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-xs text-gray-400">© 2026 SilaiConnect. All rights reserved.</p>
          <p className="text-xs text-gray-400 mt-1">silaiconnect.in</p>
        </div>
      </div>
    </div>
  );
}