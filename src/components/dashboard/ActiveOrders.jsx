// import { ORDERS } from "../../data/dashboardData";
// import SectionHeader from "../common/SectionHeader";

// export default function ActiveOrders() {
//   return (
//     <div className="mb-8">
//       <SectionHeader title="Active Orders" link="View all" />
//       <div className="space-y-4">
//         {ORDERS.map((o) => (
//           <div
//             key={o.id}
//             className="p-4 sm:p-5 rounded-xl"
//             style={{ background: "#fff", border: "1px solid #F0E8F8" }}
//           >
//             <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
//               <div className="flex items-start gap-3 min-w-0">
//                 <div
//                   className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
//                   style={{ background: o.eBg }}
//                 >
//                   {o.emoji}
//                 </div>
//                 <div className="min-w-0 flex-1">
//                   <p className="text-sm sm:text-base font-semibold text-[#1A1A1A] leading-tight truncate">
//                     {o.name}
//                   </p>
//                   <p className="text-xs sm:text-sm text-[#9CA3AF] mt-0.5">
//                     {o.tailor} · {o.id}
//                   </p>
//                   <p className="text-xs text-[#9CA3AF]">ETA: {o.eta}</p>
//                 </div>
//               </div>
//               <span
//                 className="shrink-0 text-xs sm:text-sm font-semibold px-3 py-1 rounded-full self-start whitespace-nowrap"
//                 style={{ background: o.sBg, color: o.sC }}
//               >
//                 {o.status}
//               </span>
//             </div>

//             <div className="flex items-center justify-between mb-1.5">
//               <span className="text-xs text-[#9CA3AF]">Progress</span>
//               <span className="text-xs font-semibold text-[#7C5CFC]">{o.progress}%</span>
//             </div>
//             <div className="w-full h-2 rounded-full bg-[#F0E8F8] mb-3">
//               <div
//                 className="h-full rounded-full transition-all duration-500"
//                 style={{
//                   width: `${o.progress}%`,
//                   background: "linear-gradient(90deg,#7C5CFC,#A855F7)",
//                 }}
//               />
//             </div>

//             <div className="flex gap-2 flex-wrap mb-4">
//               {o.steps.map((step, i) => (
//                 <span
//                   key={step}
//                   className="text-xs font-medium px-2.5 py-1 rounded-full"
//                   style={{
//                     background: i < o.done ? "#EDE9FE" : "#F3F4F6",
//                     color: i < o.done ? "#7C5CFC" : "#9CA3AF",
//                   }}
//                 >
//                   {i < o.done ? "✓ " : ""}{step}
//                 </span>
//               ))}
//             </div>

//             <button
//               className="w-full py-3 rounded-full text-white text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition"
//               style={{ background: "linear-gradient(135deg,#7C5CFC,#A855F7)" }}
//             >
//               📍 Track Order
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }






import { useNavigate } from "react-router-dom";
import SectionHeader from "../common/SectionHeader";

const ActiveOrders = () => {
  const navigate = useNavigate();

  const orders = [
    {
      id: "ORD-2024-001",
      name: "Designer Blouse with Pearl Work",
      tailor: "Anjali Tailors",
      eta: "2 days",
      progress: 60,
      status: "In Progress",
      emoji: "💎",
      eBg: "#EDE9FE",
      sBg: "#EDE9FE",
      sC: "#7C5CFC",
      steps: ["Confirmed", "Pickup", "Stitching", "Delivery"],
      done: 3
    },
    {
      id: "ORD-2024-002",
      name: "Simple Cotton Blouse",
      tailor: "Meera Stitching",
      eta: "6 days",
      progress: 20,
      status: "In Progress",
      emoji: "🌸",
      eBg: "#FCE7F3",
      sBg: "#EDE9FE",
      sC: "#7C5CFC",
      steps: ["Confirmed", "Pickup", "Stitching", "Delivery"],
      done: 1
    }
  ];

  const handleTrackOrder = (orderId) => {
    console.log("Tracking order:", orderId);
    navigate("/track", { state: { orderId } });
  };

  const handleViewAll = () => {
    console.log("View All clicked");
    navigate("/orders");
  };

  return (
    <div className="mb-8">
      <SectionHeader 
        title="Active Orders" 
        link="View all" 
        onSeeAll={handleViewAll}
      />
      <div className="space-y-4">
        {orders.map((o) => (
          <div
            key={o.id}
            className="p-4 sm:p-5 rounded-xl"
            style={{ background: "#fff", border: "1px solid #F0E8F8" }}
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
              <div className="flex items-start gap-3 min-w-0">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
                  style={{ background: o.eBg }}
                >
                  {o.emoji}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm sm:text-base font-semibold text-[#1A1A1A] leading-tight truncate">
                    {o.name}
                  </p>
                  <p className="text-xs sm:text-sm text-[#9CA3AF] mt-0.5">
                    {o.tailor} · {o.id}
                  </p>
                  <p className="text-xs text-[#9CA3AF]">ETA: {o.eta}</p>
                </div>
              </div>
              <span
                className="shrink-0 text-xs sm:text-sm font-semibold px-3 py-1 rounded-full self-start whitespace-nowrap"
                style={{ background: o.sBg, color: o.sC }}
              >
                {o.status}
              </span>
            </div>

            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-[#9CA3AF]">Progress</span>
              <span className="text-xs font-semibold text-[#7C5CFC]">{o.progress}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#F0E8F8] mb-3">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${o.progress}%`,
                  background: "linear-gradient(90deg,#7C5CFC,#A855F7)",
                }}
              />
            </div>

            <div className="flex gap-2 flex-wrap mb-4">
              {o.steps.map((step, i) => (
                <span
                  key={step}
                  className="text-xs font-medium px-2.5 py-1 rounded-full"
                  style={{
                    background: i < o.done ? "#EDE9FE" : "#F3F4F6",
                    color: i < o.done ? "#7C5CFC" : "#9CA3AF",
                  }}
                >
                  {i < o.done ? "✓ " : ""}{step}
                </span>
              ))}
            </div>

            <button
              onClick={() => handleTrackOrder(o.id)}
              className="w-full py-3 rounded-full text-white text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition"
              style={{ background: "linear-gradient(135deg,#7C5CFC,#A855F7)" }}
            >
              📍 Track Order
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActiveOrders;