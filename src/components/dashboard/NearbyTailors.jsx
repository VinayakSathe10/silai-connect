// import { useNavigate } from "react-router-dom";
// import { HiStar, HiOutlineScissors } from "react-icons/hi";
// import { TAILORS } from "../../data/dashboardData";
// import SectionHeader from "../common/SectionHeader";

// export default function NearbyTailors() {
//   const navigate = useNavigate();

//   return (
//     <div className="mb-8">
//       <SectionHeader 
//         title="Nearby Tailors" 
//         link="See all" 
//         navigateTo="/tailors"
//       />
//       <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-hide">
//         {TAILORS.map((t) => (
//           <div
//             key={t.name}
//             className="min-w-[140px] flex flex-col items-center p-4 rounded-xl cursor-pointer hover:shadow-md transition shrink-0"
//             style={{ background: "#fff", border: "1px solid #F0E8F8" }}
//           >
//             <div
//               className="w-14 h-14 rounded-full flex items-center justify-center text-2xl mb-3"
//               style={{ background: t.bg }}
//             >
//               {t.emoji}
//             </div>
//             <p className="text-sm font-semibold text-[#1A1A1A] text-center leading-tight mb-1">
//               {t.name}
//             </p>
//             <div className="flex items-center gap-1">
//               <HiStar size={12} className="text-yellow-400 fill-current" />
//               <span className="text-xs text-[#374151]">{t.rating}</span>
//             </div>
//             <p className="text-xs text-[#9CA3AF] mt-1">{t.dist}</p>
//             <span
//               className="mt-2 px-3 py-1 rounded-full text-xs font-semibold"
//               style={{
//                 background: t.status === "Open" ? "#ECFDF5" : "#FEF3C7",
//                 color: t.status === "Open" ? "#10B981" : "#F59E0B",
//               }}
//             >
//               {t.status}
//             </span>
//           </div>
//         ))}
        
//         {/* Browse All Tailors */}
//         <button
//           onClick={() => navigate("/tailors")}
//           className="min-w-[140px] flex flex-col items-center justify-center p-4 rounded-xl hover:bg-purple-50 transition shrink-0 gap-2"
//           style={{ border: "2px dashed #C4B5FD" }}
//         >
//           <HiOutlineScissors size={24} className="text-[#7C5CFC]" />
//           <p className="text-sm font-semibold text-[#7C5CFC] text-center leading-tight">
//             Browse All Tailors
//           </p>
//         </button>
//       </div>
//     </div>
//   );
// }


import { useNavigate } from "react-router-dom";
import { HiStar, HiOutlineScissors } from "react-icons/hi";
import { TAILORS } from "../../data/dashboardData";
import SectionHeader from "../common/SectionHeader";

export default function NearbyTailors() {
  const navigate = useNavigate();

  const handleBrowseAll = () => {
    navigate("/tailors");
  };

  return (
    <div className="mb-8">
      <SectionHeader 
        title="Nearby Tailors" 
        link="See all" 
        navigateTo="/tailors"
      />
      <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-hide">
        {TAILORS.map((t) => (
          <div
            key={t.name}
            className="min-w-[140px] flex flex-col items-center p-4 rounded-xl cursor-pointer hover:shadow-md transition shrink-0"
            style={{ background: "#fff", border: "1px solid #F0E8F8" }}
            onClick={() => navigate("/tailors")}
          >
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center text-2xl mb-3"
              style={{ background: t.bg }}
            >
              {t.emoji}
            </div>
            <p className="text-sm font-semibold text-[#1A1A1A] text-center leading-tight mb-1">
              {t.name}
            </p>
            <div className="flex items-center gap-1">
              <HiStar size={12} className="text-yellow-400 fill-current" />
              <span className="text-xs text-[#374151]">{t.rating}</span>
            </div>
            <p className="text-xs text-[#9CA3AF] mt-1">{t.dist}</p>
            <span
              className="mt-2 px-3 py-1 rounded-full text-xs font-semibold"
              style={{
                background: t.status === "Open" ? "#ECFDF5" : "#FEF3C7",
                color: t.status === "Open" ? "#10B981" : "#F59E0B",
              }}
            >
              {t.status}
            </span>
          </div>
        ))}
        
        {/* Browse All Tailors */}
        <button
          onClick={handleBrowseAll}
          className="min-w-[140px] flex flex-col items-center justify-center p-4 rounded-xl hover:bg-purple-50 transition shrink-0 gap-2"
          style={{ border: "2px dashed #C4B5FD" }}
        >
          <HiOutlineScissors size={24} className="text-[#7C5CFC]" />
          <p className="text-sm font-semibold text-[#7C5CFC] text-center leading-tight">
            Browse All Tailors
          </p>
        </button>
      </div>
    </div>
  );
}