// // import { useState } from "react";
// // import Layout from "../components/Layout";
// // import { HiArrowLeft, HiSearch, HiStar } from "react-icons/hi";
// // import { useNavigate } from "react-router-dom";

// // const ORDERS = [
// //   { id:"ORD-2024-001", name:"Designer Blouse with Pearl Work",  tailor:"Anjali Tailors",    date:"May 18, 2025", status:"In Progress",       sC:"#7C5CFC", sBg:"#EDE9FE", progress:80,  price:"₹1,200", emoji:"💎", eBg:"#E0E7FF", type:"active" },
// //   { id:"ORD-2024-002", name:"Simple Cotton Blouse",             tailor:"Meera Stitching",   date:"May 15, 2025", status:"Pickup Scheduled",  sC:"#0EA5E9", sBg:"#E0F2FE", progress:20,  price:"₹800",   emoji:"🌸", eBg:"#FCE7F3", type:"active" },
// //   { id:"ORD-2024-003", name:"Bridal Embroidered Blouse",        tailor:"Radha Couture",     date:"May 01, 2025", status:"Completed",         sC:"#10B981", sBg:"#ECFDF5", progress:100, price:"₹2,500", emoji:"👑", eBg:"#FEF9C3", type:"completed" },
// //   { id:"ORD-2024-004", name:"Party Wear Sequin Blouse",         tailor:"Divya Designs",     date:"Apr 22, 2025", status:"Completed",         sC:"#10B981", sBg:"#ECFDF5", progress:100, price:"₹1,100", emoji:"✨", eBg:"#F0FDF4", type:"completed" },
// //   { id:"ORD-2024-005", name:"Puff Sleeve Blouse",               tailor:"Priya Fashions",    date:"Apr 13, 2025", status:"Completed",         sC:"#10B981", sBg:"#ECFDF5", progress:100, price:"₹850",   emoji:"⭐", eBg:"#FEF9C3", type:"completed" },
// // ];

// // const TABS = ["All","Active","Completed","Cancelled"];

// // export default function MyOrdersPage() {
// //   const [tab, setTab]       = useState("All");
// //   const [search, setSearch] = useState("");
// //   const [ratings, setRatings] = useState({});
// //   const navigate = useNavigate();

// //   const filtered = ORDERS.filter((o) => {
// //     const matchTab = tab === "All" || o.type === tab.toLowerCase() || o.status.toLowerCase().includes(tab.toLowerCase());
// //     const matchSearch = o.name.toLowerCase().includes(search.toLowerCase()) || o.tailor.toLowerCase().includes(search.toLowerCase());
// //     return matchTab && matchSearch;
// //   });

// //   const StarRating = ({ orderId }) => (
// //     <div className="flex items-center gap-0.5">
// //       {[1,2,3,4,5].map((s) => (
// //         <button key={s} onClick={() => setRatings((r) => ({ ...r, [orderId]: s }))}>
// //           <HiStar size={14} className={ratings[orderId] >= s ? "text-yellow-400" : "text-[#D1D5DB]"} />
// //         </button>
// //       ))}
// //       <button className="text-[10.5px] text-[#7C5CFC] ml-2 font-medium">Tap to rate</button>
// //     </div>
// //   );

// //   return (
// //     <Layout>
// //       <div className="p-4 sm:p-6 max-w-[820px] mx-auto">
// //         {/* Header */}
// //         <div className="flex items-center justify-between mb-5">
// //           <div className="flex items-center gap-3">
// //             <button onClick={() => navigate(-1)} className="text-[#6B7280] hover:text-[#7C5CFC] transition"><HiArrowLeft size={20} /></button>
// //             <h1 className="text-[18px] sm:text-[20px] font-bold text-[#1A1A1A]">Order History</h1>
// //           </div>
// //           <span className="text-[12px] font-semibold text-[#9CA3AF] bg-white px-3 py-1 rounded-full border border-[#F0E8F8]">{ORDERS.length} orders</span>
// //         </div>

// //         {/* Search */}
// //         <div className="relative mb-4">
// //           <HiSearch size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
// //           <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search orders, designs, tailors..."
// //             className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-[#E4E4E7] text-[13.5px] outline-none focus:border-[#7C5CFC] bg-white transition" />
// //         </div>

// //         {/* Tabs */}
// //         <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
// //           {TABS.map((t) => (
// //             <button key={t} onClick={() => setTab(t)}
// //               className="px-4 py-1.5 rounded-full text-[12.5px] font-semibold whitespace-nowrap transition"
// //               style={tab === t ? { background: "linear-gradient(135deg,#7C5CFC,#A855F7)", color: "#fff" } : { background: "#fff", color: "#6B7280", border: "1px solid #E4E4E7" }}>
// //               {t}
// //             </button>
// //           ))}
// //         </div>

// //         {/* Orders */}
// //         <div className="space-y-4">
// //           {filtered.map((o) => (
// //             <div key={o.id} className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F0E8F8]">
// //               <div className="flex items-start justify-between gap-2 mb-3">
// //                 <div className="flex items-center gap-3 min-w-0">
// //                   <div className="w-10 h-10 rounded-xl flex items-center justify-center text-[20px] shrink-0" style={{ background: o.eBg }}>{o.emoji}</div>
// //                   <div className="min-w-0">
// //                     <p className="text-[13.5px] font-semibold text-[#1A1A1A] leading-tight truncate">{o.name}</p>
// //                     <p className="text-[11px] text-[#9CA3AF] mt-0.5">{o.tailor} · {o.id}</p>
// //                     <p className="text-[11px] text-[#9CA3AF]">{o.date}</p>
// //                   </div>
// //                 </div>
// //                 <span className="shrink-0 text-[10.5px] font-semibold px-3 py-1 rounded-full" style={{ background: o.sBg, color: o.sC }}>{o.status}</span>
// //               </div>

// //               {o.type !== "completed" && (
// //                 <>
// //                   <div className="flex items-center justify-between mb-1">
// //                     <span className="text-[11px] text-[#9CA3AF]">Progress</span>
// //                     <span className="text-[11px] font-semibold text-[#7C5CFC]">{o.progress}%</span>
// //                   </div>
// //                   <div className="w-full h-1.5 rounded-full bg-[#F0E8F8] mb-3">
// //                     <div className="h-full rounded-full" style={{ width: `${o.progress}%`, background: "linear-gradient(90deg,#7C5CFC,#A855F7)" }} />
// //                   </div>
// //                 </>
// //               )}

// //               {o.type === "completed" && (
// //                 <div className="flex items-center gap-2 mb-3">
// //                   <span className="text-[11.5px] text-[#6B7280]">Your rating:</span>
// //                   <StarRating orderId={o.id} />
// //                 </div>
// //               )}

// //               <div className="flex items-center justify-between">
// //                 <span className="text-[14px] font-bold text-[#7C5CFC]">{o.price}</span>
// //                 <div className="flex gap-2">
// //                   <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E4E4E7] text-[12px] font-medium text-[#374151] hover:bg-gray-50 transition">
// //                     🧾 Invoice
// //                   </button>
// //                   {o.type === "active" ? (
// //                     <button onClick={() => navigate("/track")}
// //                       className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-white text-[12px] font-semibold hover:opacity-90 transition"
// //                       style={{ background: "linear-gradient(135deg,#7C5CFC,#A855F7)" }}>
// //                       📍 Track
// //                     </button>
// //                   ) : (
// //                     <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E4E4E7] text-[12px] font-medium text-[#374151] hover:bg-gray-50 transition">
// //                       🔄 Reorder
// //                     </button>
// //                   )}
// //                 </div>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </Layout>
// //   );
// // }



// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { HiArrowLeft, HiSearch, HiStar } from "react-icons/hi";
// import InvoiceModal from "../components/InvoiceModal";

// const ORDERS = [
//   { id:"ORD-2024-001", name:"Designer Blouse with Pearl Work",  tailor:"Anjali Tailors",    date:"May 18, 2025", status:"In Progress",       sC:"#7C5CFC", sBg:"#EDE9FE", progress:80,  price:"₹1,200", emoji:"💎", eBg:"#E0E7FF", type:"active", invoiceNo:"INV-2024-001" },
//   { id:"ORD-2024-002", name:"Simple Cotton Blouse",             tailor:"Meera Stitching",   date:"May 15, 2025", status:"Pickup Scheduled",  sC:"#0EA5E9", sBg:"#E0F2FE", progress:20,  price:"₹800",   emoji:"🌸", eBg:"#FCE7F3", type:"active", invoiceNo:"INV-2024-002" },
//   { id:"ORD-2024-003", name:"Bridal Embroidered Blouse",        tailor:"Radha Couture",     date:"May 01, 2025", status:"Completed",         sC:"#10B981", sBg:"#ECFDF5", progress:100, price:"₹2,500", emoji:"👑", eBg:"#FEF9C3", type:"completed", invoiceNo:"INV-2024-003" },
//   { id:"ORD-2024-004", name:"Party Wear Sequin Blouse",         tailor:"Divya Designs",     date:"Apr 22, 2025", status:"Completed",         sC:"#10B981", sBg:"#ECFDF5", progress:100, price:"₹1,100", emoji:"✨", eBg:"#F0FDF4", type:"completed", invoiceNo:"INV-2024-004" },
//   { id:"ORD-2024-005", name:"Puff Sleeve Blouse",               tailor:"Priya Fashions",    date:"Apr 13, 2025", status:"Completed",         sC:"#10B981", sBg:"#ECFDF5", progress:100, price:"₹850",   emoji:"⭐", eBg:"#FEF9C3", type:"completed", invoiceNo:"INV-2024-005" },
// ];

// const TABS = ["All","Active","Completed","Cancelled"];

// export default function MyOrdersPage() {
//   const [tab, setTab] = useState("All");
//   const [search, setSearch] = useState("");
//   const [ratings, setRatings] = useState({});
//   const [selectedOrder, setSelectedOrder] = useState(null);
//   const [showInvoice, setShowInvoice] = useState(false);
//   const navigate = useNavigate();

//   const filtered = ORDERS.filter((o) => {
//     const matchTab = tab === "All" || o.type === tab.toLowerCase() || o.status.toLowerCase().includes(tab.toLowerCase());
//     const matchSearch = o.name.toLowerCase().includes(search.toLowerCase()) || o.tailor.toLowerCase().includes(search.toLowerCase());
//     return matchTab && matchSearch;
//   });

//   const StarRating = ({ orderId }) => (
//     <div className="flex items-center gap-0.5">
//       {[1,2,3,4,5].map((s) => (
//         <button key={s} onClick={() => setRatings((r) => ({ ...r, [orderId]: s }))}>
//           <HiStar size={14} className={ratings[orderId] >= s ? "text-yellow-400" : "text-[#D1D5DB]"} />
//         </button>
//       ))}
//       <button className="text-[10.5px] text-[#7C5CFC] ml-2 font-medium">Tap to rate</button>
//     </div>
//   );

//   const handleInvoiceClick = (order) => {
//     setSelectedOrder(order);
//     setShowInvoice(true);
//   };

//   const handleReorderClick = (order) => {
//     navigate("/reorder", { state: { order } });
//   };

//   return (
//     <div className="min-h-screen bg-[#FAF6FB]">
//       <div className="p-4 sm:p-6 max-w-[820px] mx-auto">
//         {/* Header */}
//         <div className="flex items-center justify-between mb-5">
//           <div className="flex items-center gap-3">
//             <button 
//               onClick={() => navigate(-1)} 
//               className="text-[#6B7280] hover:text-[#7C5CFC] transition"
//             >
//               <HiArrowLeft size={20} />
//             </button>
//             <h1 className="text-[18px] sm:text-[20px] font-bold text-[#1A1A1A]">Order History</h1>
//           </div>
//           <span className="text-[12px] font-semibold text-[#9CA3AF] bg-white px-3 py-1 rounded-full border border-[#F0E8F8]">
//             {ORDERS.length} orders
//           </span>
//         </div>

//         {/* Search */}
//         <div className="relative mb-4">
//           <HiSearch size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
//           <input 
//             value={search} 
//             onChange={(e) => setSearch(e.target.value)} 
//             placeholder="Search orders, designs, tailors..."
//             className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-[#E4E4E7] text-[13.5px] outline-none focus:border-[#7C5CFC] bg-white transition" 
//           />
//         </div>

//         {/* Tabs */}
//         <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
//           {TABS.map((t) => (
//             <button 
//               key={t} 
//               onClick={() => setTab(t)}
//               className="px-4 py-1.5 rounded-full text-[12.5px] font-semibold whitespace-nowrap transition"
//               style={tab === t ? { background: "linear-gradient(135deg,#7C5CFC,#A855F7)", color: "#fff" } : { background: "#fff", color: "#6B7280", border: "1px solid #E4E4E7" }}
//             >
//               {t}
//             </button>
//           ))}
//         </div>

//         {/* Orders */}
//         <div className="space-y-4">
//           {filtered.map((o) => (
//             <div key={o.id} className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F0E8F8]">
//               <div className="flex items-start justify-between gap-2 mb-3">
//                 <div className="flex items-center gap-3 min-w-0">
//                   <div className="w-10 h-10 rounded-xl flex items-center justify-center text-[20px] shrink-0" style={{ background: o.eBg }}>
//                     {o.emoji}
//                   </div>
//                   <div className="min-w-0">
//                     <p className="text-[13.5px] font-semibold text-[#1A1A1A] leading-tight truncate">{o.name}</p>
//                     <p className="text-[11px] text-[#9CA3AF] mt-0.5">{o.tailor} · {o.id}</p>
//                     <p className="text-[11px] text-[#9CA3AF]">{o.date}</p>
//                   </div>
//                 </div>
//                 <span className="shrink-0 text-[10.5px] font-semibold px-3 py-1 rounded-full" style={{ background: o.sBg, color: o.sC }}>
//                   {o.status}
//                 </span>
//               </div>

//               {o.type !== "completed" && (
//                 <>
//                   <div className="flex items-center justify-between mb-1">
//                     <span className="text-[11px] text-[#9CA3AF]">Progress</span>
//                     <span className="text-[11px] font-semibold text-[#7C5CFC]">{o.progress}%</span>
//                   </div>
//                   <div className="w-full h-1.5 rounded-full bg-[#F0E8F8] mb-3">
//                     <div className="h-full rounded-full" style={{ width: `${o.progress}%`, background: "linear-gradient(90deg,#7C5CFC,#A855F7)" }} />
//                   </div>
//                 </>
//               )}

//               {o.type === "completed" && (
//                 <div className="flex items-center gap-2 mb-3">
//                   <span className="text-[11.5px] text-[#6B7280]">Your rating:</span>
//                   <StarRating orderId={o.id} />
//                 </div>
//               )}

//               <div className="flex items-center justify-between">
//                 <span className="text-[14px] font-bold text-[#7C5CFC]">{o.price}</span>
//                 <div className="flex gap-2">
//                   <button 
//                     onClick={() => handleInvoiceClick(o)}
//                     className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E4E4E7] text-[12px] font-medium text-[#374151] hover:bg-gray-50 transition"
//                   >
//                     🧾 Invoice
//                   </button>
//                   {o.type === "active" ? (
//                     <button onClick={() => navigate("/track")}
//                       className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-white text-[12px] font-semibold hover:opacity-90 transition"
//                       style={{ background: "linear-gradient(135deg,#7C5CFC,#A855F7)" }}>
//                       📍 Track
//                     </button>
//                   ) : (
//                     <button 
//                       onClick={() => handleReorderClick(o)}
//                       className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E4E4E7] text-[12px] font-medium text-[#374151] hover:bg-gray-50 transition"
//                     >
//                       🔄 Reorder
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Invoice Modal */}
//       <InvoiceModal 
//         isOpen={showInvoice}
//         onClose={() => setShowInvoice(false)}
//         order={selectedOrder}
//       />
//     </div>
//   );
// }




import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { HiArrowLeft, HiSearch, HiStar } from "react-icons/hi";
import InvoiceModal from "../components/InvoiceModal";

const ORDERS = [
  { id:"ORD-2024-001", name:"Designer Blouse with Pearl Work",  tailor:"Anjali Tailors",    date:"May 18, 2025", status:"In Progress",       sC:"#7C5CFC", sBg:"#EDE9FE", progress:80,  price:"₹1,200", emoji:"💎", eBg:"#E0E7FF", type:"active", invoiceNo:"INV-2024-001" },
  { id:"ORD-2024-002", name:"Simple Cotton Blouse",             tailor:"Meera Stitching",   date:"May 15, 2025", status:"Pickup Scheduled",  sC:"#0EA5E9", sBg:"#E0F2FE", progress:20,  price:"₹800",   emoji:"🌸", eBg:"#FCE7F3", type:"active", invoiceNo:"INV-2024-002" },
  { id:"ORD-2024-003", name:"Bridal Embroidered Blouse",        tailor:"Radha Couture",     date:"May 01, 2025", status:"Completed",         sC:"#10B981", sBg:"#ECFDF5", progress:100, price:"₹2,500", emoji:"👑", eBg:"#FEF9C3", type:"completed", invoiceNo:"INV-2024-003" },
  { id:"ORD-2024-004", name:"Party Wear Sequin Blouse",         tailor:"Divya Designs",     date:"Apr 22, 2025", status:"Completed",         sC:"#10B981", sBg:"#ECFDF5", progress:100, price:"₹1,100", emoji:"✨", eBg:"#F0FDF4", type:"completed", invoiceNo:"INV-2024-004" },
  { id:"ORD-2024-005", name:"Puff Sleeve Blouse",               tailor:"Priya Fashions",    date:"Apr 13, 2025", status:"Completed",         sC:"#10B981", sBg:"#ECFDF5", progress:100, price:"₹850",   emoji:"⭐", eBg:"#FEF9C3", type:"completed", invoiceNo:"INV-2024-005" },
];

const TABS = ["All", "Active", "Completed", "Cancelled"];

export default function MyOrdersPage() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get tab from location state or default to "All"
  const initialTab = location.state?.tab || "All";
  const [tab, setTab] = useState(initialTab);
  const [search, setSearch] = useState("");
  const [ratings, setRatings] = useState({});
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showInvoice, setShowInvoice] = useState(false);

  // Update tab when location state changes
  useEffect(() => {
    if (location.state?.tab) {
      setTab(location.state.tab);
    }
  }, [location.state]);

  const filtered = ORDERS.filter((o) => {
    const matchTab = tab === "All" || o.type === tab.toLowerCase() || o.status.toLowerCase().includes(tab.toLowerCase());
    const matchSearch = o.name.toLowerCase().includes(search.toLowerCase()) || o.tailor.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  const StarRating = ({ orderId }) => (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map((s) => (
        <button key={s} onClick={() => setRatings((r) => ({ ...r, [orderId]: s }))}>
          <HiStar size={14} className={ratings[orderId] >= s ? "text-yellow-400" : "text-[#D1D5DB]"} />
        </button>
      ))}
      <button className="text-[10.5px] text-[#7C5CFC] ml-2 font-medium">Tap to rate</button>
    </div>
  );

  const handleInvoiceClick = (order) => {
    setSelectedOrder(order);
    setShowInvoice(true);
  };

  const handleReorderClick = (order) => {
    navigate("/reorder", { state: { order } });
  };

  return (
    <div className="min-h-screen bg-[#FAF6FB]">
      <div className="p-4 sm:p-6 max-w-[820px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate(-1)} 
              className="text-[#6B7280] hover:text-[#7C5CFC] transition"
            >
              <HiArrowLeft size={20} />
            </button>
            <h1 className="text-[18px] sm:text-[20px] font-bold text-[#1A1A1A]">Order History</h1>
          </div>
          <span className="text-[12px] font-semibold text-[#9CA3AF] bg-white px-3 py-1 rounded-full border border-[#F0E8F8]">
            {ORDERS.length} orders
          </span>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <HiSearch size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
          <input 
            value={search} 
            onChange={(e) => setSearch(e.target.value)} 
            placeholder="Search orders, designs, tailors..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-[#E4E4E7] text-[13.5px] outline-none focus:border-[#7C5CFC] bg-white transition" 
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
          {TABS.map((t) => (
            <button 
              key={t} 
              onClick={() => setTab(t)}
              className={`px-4 py-1.5 rounded-full text-[12.5px] font-semibold whitespace-nowrap transition ${
                tab === t 
                  ? 'bg-[#7C3AED] text-white' 
                  : 'bg-white text-[#6B7280] border border-[#E4E4E7] hover:bg-gray-50'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Orders */}
        <div className="space-y-4">
          {filtered.length > 0 ? (
            filtered.map((o) => (
              <div key={o.id} className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F0E8F8]">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-[20px] shrink-0" style={{ background: o.eBg }}>
                      {o.emoji}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-semibold text-[#1A1A1A] leading-tight truncate">{o.name}</p>
                      <p className="text-[11px] text-[#9CA3AF] mt-0.5">{o.tailor} · {o.id}</p>
                      <p className="text-[11px] text-[#9CA3AF]">{o.date}</p>
                    </div>
                  </div>
                  <span className="shrink-0 text-[10.5px] font-semibold px-3 py-1 rounded-full" style={{ background: o.sBg, color: o.sC }}>
                    {o.status}
                  </span>
                </div>

                {o.type !== "completed" && (
                  <>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] text-[#9CA3AF]">Progress</span>
                      <span className="text-[11px] font-semibold text-[#7C5CFC]">{o.progress}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#F0E8F8] mb-3">
                      <div className="h-full rounded-full" style={{ width: `${o.progress}%`, background: "linear-gradient(90deg,#7C5CFC,#A855F7)" }} />
                    </div>
                  </>
                )}

                {o.type === "completed" && (
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[11.5px] text-[#6B7280]">Your rating:</span>
                    <StarRating orderId={o.id} />
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className="text-[14px] font-bold text-[#7C5CFC]">{o.price}</span>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleInvoiceClick(o)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E4E4E7] text-[12px] font-medium text-[#374151] hover:bg-gray-50 transition"
                    >
                      🧾 Invoice
                    </button>
                    {o.type === "active" ? (
                      <button onClick={() => navigate("/track")}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-white text-[12px] font-semibold hover:opacity-90 transition"
                        style={{ background: "linear-gradient(135deg,#7C5CFC,#A855F7)" }}>
                        📍 Track
                      </button>
                    ) : (
                      <button 
                        onClick={() => handleReorderClick(o)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E4E4E7] text-[12px] font-medium text-[#374151] hover:bg-gray-50 transition"
                      >
                        🔄 Reorder
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-2xl p-8 text-center border border-gray-100">
              <p className="text-4xl mb-3">📦</p>
              <h3 className="text-lg font-semibold text-[#1A1A1A]">No {tab} Orders</h3>
              <p className="text-sm text-gray-500 mt-1">You don't have any {tab.toLowerCase()} orders yet.</p>
            </div>
          )}
        </div>
      </div>

      {/* Invoice Modal */}
      <InvoiceModal 
        isOpen={showInvoice}
        onClose={() => setShowInvoice(false)}
        order={selectedOrder}
      />
    </div>
  );
}