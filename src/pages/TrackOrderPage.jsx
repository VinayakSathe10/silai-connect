// import Layout from "../components/Layout";
// import { HiArrowLeft, HiStar, HiLocationMarker } from "react-icons/hi";
// import { useNavigate } from "react-router-dom";

// const TIMELINE = [
//   { label:"Order Created",     icon:"🟢", done:true,  time:"",                  sub:"Your order has been placed and payment captured" },
//   { label:"Tailor Assigned",   icon:"✂️", done:true,  time:"Today, 2:00–3:00 PM", sub:"Anjali tailors has been assigned to your order" },
//   { label:"Porter Assigned",   icon:"📦", done:true,  time:"Today, 3:30 PM",    sub:"Rajesh Kumar (PRT-007) will handle your pickup" },
//   { label:"Pickup Scheduled",  icon:"📅", done:true,  time:"",                  sub:"Pickup booked for today 2:00 PM – 3:30 PM" },
//   { label:"Pickup Completed",  icon:"✅", done:true,  time:"",                  sub:"Fabric & reference blouse collected. OTP verified" },
//   { label:"Tailor Accepted",   icon:"✅", done:true,  time:"",                  sub:"Anjali tailors has accepted and received your fabric" },
//   { label:"Fabric Received",   icon:"✅", done:true,  time:"Tomorrow, 12:30 PM",sub:"Fabric inspected and ready for cutting" },
//   { label:"Cutting",           icon:"✅", done:true,  time:"",                  sub:"Fabric has been measured and cut to pattern" },
//   { label:"Stitching Started", icon:"🟠", done:true,  time:"Now",               sub:"Anjali tailors has begun stitching your blouse", active:true },
//   { label:"Quality Check",     icon:"⚪", done:false, time:"",                  sub:"Admin quality inspection in progress" },
//   { label:"Ready for Delivery",icon:"⚪", done:false, time:"",                  sub:"Quality passed! Porter will be assigned for delivery" },
//   { label:"Out for Delivery",  icon:"⚪", done:false, time:"",                  sub:"Porter is heading to your address. OTP sent" },
//   { label:"Delivered",         icon:"⚪", done:false, time:"",                  sub:"" },
// ];

// export default function TrackOrderPage() {
//   const navigate = useNavigate();
//   return (
//     <Layout>
//       <div className="flex flex-col lg:flex-row min-h-screen">
//         {/* Left */}
//         <div className="flex-1 p-4 sm:p-6 overflow-y-auto">
//           {/* Header */}
//           <div className="flex items-center justify-between mb-5">
//             <div className="flex items-center gap-3">
//               <button onClick={() => navigate(-1)} className="text-[#6B7280] hover:text-[#7C5CFC]"><HiArrowLeft size={20} /></button>
//               <div>
//                 <h1 className="text-[18px] font-bold text-[#1A1A1A]">Track Order</h1>
//                 <p className="text-[11.5px] text-[#9CA3AF]">ORD-2024-001</p>
//               </div>
//             </div>
//             <div className="flex gap-2">
//               <button className="w-8 h-8 rounded-full bg-white border border-[#E4E4E7] flex items-center justify-center text-[14px]">↗</button>
//               <button className="w-8 h-8 rounded-full bg-white border border-[#E4E4E7] flex items-center justify-center text-[14px]">⬇</button>
//             </div>
//           </div>

//           {/* Order summary */}
//           <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F0E8F8] mb-5">
//             <div className="flex items-center justify-between mb-3">
//               <span className="text-[10.5px] font-bold text-[#F59E0B] bg-[#FEF3C7] px-2.5 py-0.5 rounded-full">🔶 In Progress</span>
//             </div>
//             <div className="flex items-center justify-between">
//               <div>
//                 <h2 className="text-[17px] font-bold text-[#1A1A1A]">Designer Blouse with Pearl Work</h2>
//                 <p className="text-[12px] text-[#9CA3AF] mt-0.5">Anjali Tailors · ORD-2024-001</p>
//               </div>
//               <span className="text-[32px]">💎</span>
//             </div>
//             <div className="mt-4">
//               <div className="flex items-center justify-between mb-1.5">
//                 <span className="text-[11.5px] text-[#9CA3AF]">Overall Progress</span>
//                 <span className="text-[11.5px] font-bold text-[#7C5CFC]">69%</span>
//               </div>
//               <div className="w-full h-2 rounded-full bg-[#F0E8F8]">
//                 <div className="h-full rounded-full" style={{ width: "69%", background: "linear-gradient(90deg,#7C5CFC,#F472B6)" }} />
//               </div>
//               <p className="text-[11.5px] text-[#6B7280] mt-2 flex items-center gap-1">
//                 <span className="text-[#7C5CFC]">⏱</span> ETA: Expected May 25, 2026
//               </p>
//             </div>
//           </div>

//           {/* Timeline */}
//           <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F0E8F8]">
//             <div className="flex items-center justify-between mb-4">
//               <h3 className="text-[14px] font-bold text-[#1A1A1A]">Order Timeline</h3>
//               <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#E0F2FE] text-[#0EA5E9]">STITCHING_STARTED</span>
//             </div>
//             <div className="space-y-0">
//               {TIMELINE.map((step, i) => (
//                 <div key={step.label} className="flex gap-3">
//                   <div className="flex flex-col items-center">
//                     <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[13px] shrink-0 ${step.active ? "ring-2 ring-[#F59E0B] ring-offset-1" : ""}`}
//                       style={{ background: step.done ? (step.active ? "#F59E0B" : "#7C5CFC") : "#F3F4F6" }}>
//                       {step.done ? <span className="text-white text-[10px]">✓</span> : <span className="text-[#9CA3AF] text-[10px]">○</span>}
//                     </div>
//                     {i < TIMELINE.length - 1 && <div className="w-0.5 flex-1 my-0.5" style={{ background: step.done ? "#7C5CFC" : "#E4E4E7", minHeight: "20px" }} />}
//                   </div>
//                   <div className="pb-4 flex-1 min-w-0">
//                     <div className="flex items-center justify-between gap-2">
//                       <p className={`text-[12.5px] font-semibold ${step.done ? "text-[#1A1A1A]" : "text-[#9CA3AF]"}`}>
//                         {step.label} {step.active && <span className="text-[10px] font-bold text-[#F59E0B] bg-[#FEF3C7] px-1.5 py-0.5 rounded-full ml-1">NOW</span>}
//                       </p>
//                       {step.time && <span className="text-[10px] text-[#9CA3AF] shrink-0">{step.time}</span>}
//                     </div>
//                     {step.sub && <p className={`text-[11px] mt-0.5 ${step.done ? "text-[#6B7280]" : "text-[#C4B5FD]"}`}>{step.sub}</p>}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Right Panel */}
//         <div className="w-full lg:w-[280px] xl:w-[300px] p-4 sm:p-5 space-y-4 border-t lg:border-t-0 lg:border-l border-[#F0E8F8]">
//           {/* Map */}
//           <div className="bg-white rounded-2xl border border-[#F0E8F8] overflow-hidden">
//             <div className="px-4 pt-4 pb-2">
//               <p className="text-[13.5px] font-bold text-[#1A1A1A]">Porter Tracking</p>
//             </div>
//             <div className="h-[140px] flex items-center justify-center relative" style={{ background: "linear-gradient(135deg,#F3F0FF,#FCE7F3)" }}>
//               <div className="absolute inset-0 flex items-center justify-center">
//                 <div className="border-2 border-dashed border-[#C4B5FD] rounded-full w-20 h-20 flex items-center justify-center">
//                   <HiLocationMarker size={24} className="text-[#7C5CFC]" />
//                 </div>
//               </div>
//               <p className="absolute bottom-3 text-[10.5px] text-[#7C5CFC] font-medium bg-white/80 px-2.5 py-1 rounded-full">Porter en route to tailor</p>
//             </div>
//             <div className="flex items-center justify-between px-4 py-3">
//               <div className="flex items-center gap-2">
//                 <div className="w-8 h-8 rounded-full flex items-center justify-center text-[16px]" style={{ background: "#EDE9FE" }}>🚴</div>
//                 <div>
//                   <p className="text-[12px] font-semibold text-[#1A1A1A]">Rajesh Kumar</p>
//                   <p className="text-[10.5px] text-[#9CA3AF]">Your Porter</p>
//                 </div>
//               </div>
//               <button className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[14px]" style={{ background: "linear-gradient(135deg,#7C5CFC,#A855F7)" }}>📞</button>
//             </div>
//           </div>

//           {/* Tailor */}
//           <div className="bg-white rounded-2xl p-4 border border-[#F0E8F8]">
//             <p className="text-[13.5px] font-bold text-[#1A1A1A] mb-3">Your Tailor</p>
//             <div className="flex items-center gap-3 mb-3">
//               <div className="w-10 h-10 rounded-xl flex items-center justify-center text-[20px]" style={{ background: "#EDE9FE" }}>🧵</div>
//               <div>
//                 <p className="text-[13px] font-bold text-[#1A1A1A]">Anjali Tailors</p>
//                 <div className="flex items-center gap-1">
//                   <HiStar size={11} className="text-yellow-400" />
//                   <span className="text-[11px] text-[#374151] font-semibold">4.9</span>
//                   <span className="text-[10.5px] text-[#9CA3AF]">(196 reviews)</span>
//                 </div>
//               </div>
//             </div>
//             <div className="space-y-1.5">
//               {[["Design","Boat Neck with Pearl Work"],["Deadline","May 25, 2026"],["Amount","₹1,200"]].map(([k,v]) => (
//                 <div key={k} className="flex items-center justify-between">
//                   <span className="text-[11.5px] text-[#9CA3AF]">{k}</span>
//                   <span className={`text-[11.5px] font-semibold ${k === "Amount" ? "text-[#7C5CFC]" : k === "Deadline" ? "text-[#7C5CFC]" : "text-[#374151]"}`}>{v}</span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Delivery Address */}
//           <div className="bg-white rounded-2xl p-4 border border-[#F0E8F8]">
//             <p className="text-[13.5px] font-bold text-[#1A1A1A] mb-2">Delivery Address</p>
//             <div className="flex items-start gap-2">
//               <HiLocationMarker size={14} className="text-[#7C5CFC] mt-0.5 shrink-0" />
//               <p className="text-[12px] text-[#6B7280] leading-relaxed">42, 2nd Cross, Indiranagar,<br/>Bangalore – 560038,<br/>Karnataka</p>
//             </div>
//           </div>

//           {/* Buttons */}
//           <div className="grid grid-cols-2 gap-2">
//             <button className="py-2.5 rounded-xl border border-[#E4E4E7] text-[12.5px] font-semibold text-[#374151] hover:bg-gray-50 transition">All Orders</button>
//             <button className="py-2.5 rounded-xl text-white text-[12.5px] font-semibold hover:opacity-90 transition" style={{ background: "linear-gradient(135deg,#7C5CFC,#A855F7)" }}>Get Invoice</button>
//           </div>

//           <p className="text-[10.5px] text-[#9CA3AF] text-center">
//             Cancellation <span className="text-red-400 font-medium">not available</span> after fabric pickup. <span className="text-[#7C5CFC] cursor-pointer">See refund policy</span>
//           </p>
//         </div>
//       </div>
//     </Layout>
//   );
// }





import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { HiArrowLeft, HiStar, HiLocationMarker } from "react-icons/hi";

const TIMELINE = [
  { label:"Order Created",     icon:"🟢", done:true,  time:"",                  sub:"Your order has been placed and payment captured" },
  { label:"Tailor Assigned",   icon:"✂️", done:true,  time:"Today, 2:00–3:00 PM", sub:"Anjali tailors has been assigned to your order" },
  { label:"Porter Assigned",   icon:"📦", done:true,  time:"Today, 3:30 PM",    sub:"Rajesh Kumar (PRT-007) will handle your pickup" },
  { label:"Pickup Scheduled",  icon:"📅", done:true,  time:"",                  sub:"Pickup booked for today 2:00 PM – 3:30 PM" },
  { label:"Pickup Completed",  icon:"✅", done:true,  time:"",                  sub:"Fabric & reference blouse collected. OTP verified" },
  { label:"Tailor Accepted",   icon:"✅", done:true,  time:"",                  sub:"Anjali tailors has accepted and received your fabric" },
  { label:"Fabric Received",   icon:"✅", done:true,  time:"Tomorrow, 12:30 PM",sub:"Fabric inspected and ready for cutting" },
  { label:"Cutting",           icon:"✅", done:true,  time:"",                  sub:"Fabric has been measured and cut to pattern" },
  { label:"Stitching Started", icon:"🟠", done:true,  time:"Now",               sub:"Anjali tailors has begun stitching your blouse", active:true },
  { label:"Quality Check",     icon:"⚪", done:false, time:"",                  sub:"Admin quality inspection in progress" },
  { label:"Ready for Delivery",icon:"⚪", done:false, time:"",                  sub:"Quality passed! Porter will be assigned for delivery" },
  { label:"Out for Delivery",  icon:"⚪", done:false, time:"",                  sub:"Porter is heading to your address. OTP sent" },
  { label:"Delivered",         icon:"⚪", done:false, time:"",                  sub:"" },
];

export default function TrackOrderPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get order ID from location state
    const orderId = location.state?.orderId;
    
    // Mock order data
    const mockOrder = {
      id: orderId || "ORD-2024-001",
      name: "Designer Blouse with Pearl Work",
      tailor: "Anjali Tailors",
      status: "In Progress",
      eta: "May 25, 2026",
      progress: 69,
      amount: "₹1,200"
    };
    
    setOrder(mockOrder);
    setLoading(false);
  }, [location]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF6FB] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#7C3AED] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-gray-500">Loading order details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF6FB]">
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Left Column */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <button onClick={() => navigate(-1)} className="text-[#6B7280] hover:text-[#7C5CFC] transition p-1">
                <HiArrowLeft size={20} />
              </button>
              <div>
                <h1 className="text-[18px] font-bold text-[#1A1A1A]">Track Order</h1>
                <p className="text-[11.5px] text-[#9CA3AF]">{order?.id}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="w-8 h-8 rounded-full bg-white border border-[#E4E4E7] flex items-center justify-center text-[14px] hover:bg-gray-50 transition">
                ↗
              </button>
              <button className="w-8 h-8 rounded-full bg-white border border-[#E4E4E7] flex items-center justify-center text-[14px] hover:bg-gray-50 transition">
                ⬇
              </button>
            </div>
          </div>

          {/* Order summary */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F0E8F8] mb-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10.5px] font-bold text-[#F59E0B] bg-[#FEF3C7] px-2.5 py-0.5 rounded-full">
                🔶 In Progress
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-[17px] font-bold text-[#1A1A1A]">{order?.name}</h2>
                <p className="text-[12px] text-[#9CA3AF] mt-0.5">{order?.tailor} · {order?.id}</p>
              </div>
              <span className="text-[32px]">💎</span>
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11.5px] text-[#9CA3AF]">Overall Progress</span>
                <span className="text-[11.5px] font-bold text-[#7C5CFC]">{order?.progress}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#F0E8F8]">
                <div 
                  className="h-full rounded-full" 
                  style={{ width: `${order?.progress}%`, background: "linear-gradient(90deg,#7C5CFC,#F472B6)" }} 
                />
              </div>
              <p className="text-[11.5px] text-[#6B7280] mt-2 flex items-center gap-1">
                <span className="text-[#7C5CFC]">⏱</span> ETA: Expected {order?.eta}
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F0E8F8]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[14px] font-bold text-[#1A1A1A]">Order Timeline</h3>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#E0F2FE] text-[#0EA5E9]">
                STITCHING_STARTED
              </span>
            </div>
            <div className="space-y-0">
              {TIMELINE.map((step, i) => (
                <div key={step.label} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div 
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-[13px] shrink-0 ${step.active ? "ring-2 ring-[#F59E0B] ring-offset-1" : ""}`}
                      style={{ background: step.done ? (step.active ? "#F59E0B" : "#7C5CFC") : "#F3F4F6" }}
                    >
                      {step.done ? <span className="text-white text-[10px]">✓</span> : <span className="text-[#9CA3AF] text-[10px]">○</span>}
                    </div>
                    {i < TIMELINE.length - 1 && <div className="w-0.5 flex-1 my-0.5" style={{ background: step.done ? "#7C5CFC" : "#E4E4E7", minHeight: "20px" }} />}
                  </div>
                  <div className="pb-4 flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className={`text-[12.5px] font-semibold ${step.done ? "text-[#1A1A1A]" : "text-[#9CA3AF]"}`}>
                        {step.label} {step.active && <span className="text-[10px] font-bold text-[#F59E0B] bg-[#FEF3C7] px-1.5 py-0.5 rounded-full ml-1">NOW</span>}
                      </p>
                      {step.time && <span className="text-[10px] text-[#9CA3AF] shrink-0">{step.time}</span>}
                    </div>
                    {step.sub && <p className={`text-[11px] mt-0.5 ${step.done ? "text-[#6B7280]" : "text-[#C4B5FD]"}`}>{step.sub}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-full lg:w-[280px] xl:w-[300px] p-4 sm:p-5 space-y-4 border-t lg:border-t-0 lg:border-l border-[#F0E8F8]">
          {/* Map */}
          <div className="bg-white rounded-2xl border border-[#F0E8F8] overflow-hidden">
            <div className="px-4 pt-4 pb-2">
              <p className="text-[13.5px] font-bold text-[#1A1A1A]">Porter Tracking</p>
            </div>
            <div className="h-[140px] flex items-center justify-center relative" style={{ background: "linear-gradient(135deg,#F3F0FF,#FCE7F3)" }}>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="border-2 border-dashed border-[#C4B5FD] rounded-full w-20 h-20 flex items-center justify-center">
                  <HiLocationMarker size={24} className="text-[#7C5CFC]" />
                </div>
              </div>
              <p className="absolute bottom-3 text-[10.5px] text-[#7C5CFC] font-medium bg-white/80 px-2.5 py-1 rounded-full">
                Porter en route to tailor
              </p>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-[16px]" style={{ background: "#EDE9FE" }}>
                  🚴
                </div>
                <div>
                  <p className="text-[12px] font-semibold text-[#1A1A1A]">Rajesh Kumar</p>
                  <p className="text-[10.5px] text-[#9CA3AF]">Your Porter</p>
                </div>
              </div>
              <button className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[14px]" style={{ background: "linear-gradient(135deg,#7C5CFC,#A855F7)" }}>
                📞
              </button>
            </div>
          </div>

          {/* Tailor */}
          <div className="bg-white rounded-2xl p-4 border border-[#F0E8F8]">
            <p className="text-[13.5px] font-bold text-[#1A1A1A] mb-3">Your Tailor</p>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-[20px]" style={{ background: "#EDE9FE" }}>
                🧵
              </div>
              <div>
                <p className="text-[13px] font-bold text-[#1A1A1A]">Anjali Tailors</p>
                <div className="flex items-center gap-1">
                  <HiStar size={11} className="text-yellow-400" />
                  <span className="text-[11px] text-[#374151] font-semibold">4.9</span>
                  <span className="text-[10.5px] text-[#9CA3AF]">(196 reviews)</span>
                </div>
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11.5px] text-[#9CA3AF]">Design</span>
                <span className="text-[11.5px] font-semibold text-[#374151]">Boat Neck with Pearl Work</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[11.5px] text-[#9CA3AF]">Deadline</span>
                <span className="text-[11.5px] font-semibold text-[#7C5CFC]">{order?.eta}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[11.5px] text-[#9CA3AF]">Amount</span>
                <span className="text-[11.5px] font-semibold text-[#7C5CFC]">{order?.amount}</span>
              </div>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="bg-white rounded-2xl p-4 border border-[#F0E8F8]">
            <p className="text-[13.5px] font-bold text-[#1A1A1A] mb-2">Delivery Address</p>
            <div className="flex items-start gap-2">
              <HiLocationMarker size={14} className="text-[#7C5CFC] mt-0.5 shrink-0" />
              <p className="text-[12px] text-[#6B7280] leading-relaxed">
                42, 2nd Cross, Indiranagar,<br/>Bangalore – 560038,<br/>Karnataka
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button 
              onClick={() => navigate("/orders")}
              className="py-2.5 rounded-xl border border-[#E4E4E7] text-[12.5px] font-semibold text-[#374151] hover:bg-gray-50 transition"
            >
              All Orders
            </button>
            <button 
              className="py-2.5 rounded-xl text-white text-[12.5px] font-semibold hover:opacity-90 transition" 
              style={{ background: "linear-gradient(135deg,#7C5CFC,#A855F7)" }}
            >
              Get Invoice
            </button>
          </div>

          <p className="text-[10.5px] text-[#9CA3AF] text-center">
            Cancellation <span className="text-red-400 font-medium">not available</span> after fabric pickup. <span className="text-[#7C5CFC] cursor-pointer">See refund policy</span>
          </p>
        </div>
      </div>
    </div>
  );
}