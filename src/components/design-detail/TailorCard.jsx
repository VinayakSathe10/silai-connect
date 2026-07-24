// import { HiStar, HiCheck } from "react-icons/hi";

// const TailorCard = ({ tailor, isSelected, onSelect }) => {
//   const scoreLabels = ["Design Match", "Rating", "Distance", "Availability", "Completion"];

//   return (
//     <div 
//       className={`bg-white rounded-2xl p-6 shadow-sm border-2 transition cursor-pointer ${
//         isSelected ? 'border-[#7C3AED]' : 'border-gray-100 hover:border-[#7C3AED]'
//       }`}
//       onClick={onSelect}
//     >
//       <div className="flex items-start justify-between mb-3">
//         <div>
//           <h4 className="font-semibold text-[#222]">{tailor.name}</h4>
//           <div className="flex items-center gap-3 mt-1">
//             <div className="flex items-center gap-1">
//               <HiStar className="text-yellow-400" size={14} />
//               <span className="font-semibold text-sm">{tailor.rating}</span>
//               <span className="text-gray-500 text-sm">({tailor.reviews})</span>
//             </div>
//             <span className="text-gray-400">•</span>
//             <span className="text-gray-600 text-sm">{tailor.location}</span>
//             <span className="text-gray-400">•</span>
//             <span className="text-gray-600 text-sm">{tailor.deliveryTime}</span>
//           </div>
//         </div>
//         {isSelected && (
//           <span className="bg-[#7C3AED] text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
//             <HiCheck size={14} /> Selected
//           </span>
//         )}
//       </div>

//       {/* Scores */}
//       <div className="flex gap-4 mb-3">
//         {tailor.scores.map((score, index) => (
//           <div key={index} className="text-center">
//             <div className="font-semibold text-[#222] text-sm">{score}%</div>
//             <div className="text-xs text-gray-400">{scoreLabels[index]}</div>
//           </div>
//         ))}
//       </div>

//       <div className="flex items-center justify-between">
//         <span className="text-sm text-gray-500">{tailor.capacity}</span>
//         <div className="flex gap-2">
//           {tailor.specialties.map((specialty) => (
//             <span key={specialty} className="text-xs bg-[#F3E8FF] text-[#7C3AED] px-2 py-1 rounded-full">
//               {specialty}
//             </span>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TailorCard;


import { HiStar, HiCheck } from "react-icons/hi";

const TailorCard = ({ tailor, index, isSelected, onSelect }) => {
  const scoreLabels = ["Design Match", "Rating", "Distance", "Availability", "Completion"];

  return (
    <div 
      className={`bg-white rounded-2xl p-6 shadow-sm border transition cursor-pointer ${
        isSelected ? 'border-[#7C3AED] bg-[#FAF6FB] shadow-md' : 'border-gray-100 hover:border-[#7C3AED]'
      }`}
      onClick={onSelect}
    >
      {/* Header with Number and Name */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-400">#{index + 1}</span>
            <h4 className="font-semibold text-[#222] text-lg">{tailor.name}</h4>
            {index === 0 && !isSelected && (
              <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-0.5 rounded-full">
                Best Match
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 mt-1 flex-wrap">
            <div className="flex items-center gap-1">
              <HiStar className="text-yellow-400" size={16} />
              <span className="font-semibold text-[#222]">{tailor.rating}</span>
              <span className="text-gray-500 text-sm">({tailor.reviews})</span>
            </div>
            <span className="text-gray-300">•</span>
            <span className="text-gray-600 text-sm">{tailor.location}</span>
            <span className="text-gray-300">•</span>
            <span className="text-gray-600 text-sm">{tailor.deliveryTime}</span>
          </div>
        </div>
        {isSelected && (
          <span className="text-xs text-gray-500">auto-assigned on confirmation</span>
        )}
      </div>

      {/* Score Bars */}
      <div className="grid grid-cols-5 gap-2 mt-4">
        {tailor.scores.map((score, idx) => (
          <div key={idx}>
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">{scoreLabels[idx]}</span>
              <span className="font-semibold text-[#222]">{score}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
              <div
                className="h-1.5 rounded-full bg-[#7C3AED]"
                style={{ width: `${score}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Capacity and Specialties */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
        <span className="text-sm text-gray-500">{tailor.capacity}</span>
        <div className="flex gap-2 flex-wrap">
          {tailor.specialties.map((specialty) => (
            <span 
              key={specialty} 
              className="text-xs bg-[#F3E8FF] text-[#7C3AED] px-3 py-1 rounded-full"
            >
              {specialty}
            </span>
          ))}
        </div>
      </div>

      {/* Selected Badge */}
      {isSelected && (
        <div className="mt-3 pt-3 border-t border-[#7C3AED]/20">
          <span className="flex items-center gap-2 text-sm font-medium text-[#7C3AED]">
            <HiCheck size={18} />
            Selected – auto-assigned on confirmation
          </span>
        </div>
      )}
    </div>
  );
};

export default TailorCard;