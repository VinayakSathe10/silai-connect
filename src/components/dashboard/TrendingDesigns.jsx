// import { DESIGNS } from "../../data/dashboardData";
// import SectionHeader from "../common/SectionHeader";

// export default function TrendingDesigns() {
//   return (
//     <div className="mb-8">
//       <SectionHeader title="🔥 Trending Designs" link="See all" />
//       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
//         {DESIGNS.map((d) => (
//           <div
//             key={d.name}
//             className="rounded-xl overflow-hidden cursor-pointer hover:shadow-md transition"
//             style={{ background: "#fff", border: "1px solid #F0E8F8" }}
//           >
//             <div
//               className="h-[160px] sm:h-[180px] flex items-center justify-center text-5xl sm:text-6xl"
//               style={{ background: `linear-gradient(${d.grad})` }}
//             >
//               {d.emoji}
//             </div>
//             <div className="p-3">
//               <span
//                 className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full mb-2"
//                 style={{ background: d.badgeBg, color: d.badgeC }}
//               >
//                 {d.badge}
//               </span>
//               <p className="text-sm sm:text-base font-semibold text-[#1A1A1A] leading-tight">
//                 {d.name}
//               </p>
//               <div className="flex items-center justify-between mt-2">
//                 <span className="text-base font-bold text-[#7C5CFC]">{d.price}</span>
//                 <span className="text-xs text-[#9CA3AF]">{d.orders}</span>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }



import { useNavigate } from "react-router-dom";
import { DESIGNS } from "../../data/dashboardData";
import SectionHeader from "../common/SectionHeader";

export default function TrendingDesigns() {
  const navigate = useNavigate();

  return (
    <div className="mb-8">
      {/* ADD NAVIGATE PROP HERE */}
      <SectionHeader 
        title="🔥 Trending Designs" 
        link="See all"
        navigateTo="/trending-designs"  // <-- THIS FIXES THE ISSUE
      />
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {DESIGNS.map((d) => (
          <div
            key={d.name}
            className="rounded-xl overflow-hidden cursor-pointer hover:shadow-md transition"
            style={{ background: "#fff", border: "1px solid #F0E8F8" }}
            onClick={() => navigate("/trending-designs")} // Make cards clickable too
          >
            <div
              className="h-[160px] sm:h-[180px] flex items-center justify-center text-5xl sm:text-6xl"
              style={{ background: `linear-gradient(${d.grad})` }}
            >
              {d.emoji}
            </div>
            <div className="p-3">
              <span
                className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full mb-2"
                style={{ background: d.badgeBg, color: d.badgeC }}
              >
                {d.badge}
              </span>
              <p className="text-sm sm:text-base font-semibold text-[#1A1A1A] leading-tight">
                {d.name}
              </p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-base font-bold text-[#7C5CFC]">{d.price}</span>
                <span className="text-xs text-[#9CA3AF]">{d.orders}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}