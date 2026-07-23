import { HiStar, HiCheck } from "react-icons/hi";

const TailorCard = ({ tailor, isSelected, onSelect }) => {
  const scoreLabels = ["Design Match", "Rating", "Distance", "Availability", "Completion"];

  return (
    <div 
      className={`bg-white rounded-2xl p-6 shadow-sm border-2 transition cursor-pointer ${
        isSelected ? 'border-[#7C3AED]' : 'border-gray-100 hover:border-[#7C3AED]'
      }`}
      onClick={onSelect}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-semibold text-[#222]">{tailor.name}</h4>
          <div className="flex items-center gap-3 mt-1">
            <div className="flex items-center gap-1">
              <HiStar className="text-yellow-400" size={14} />
              <span className="font-semibold text-sm">{tailor.rating}</span>
              <span className="text-gray-500 text-sm">({tailor.reviews})</span>
            </div>
            <span className="text-gray-400">•</span>
            <span className="text-gray-600 text-sm">{tailor.location}</span>
            <span className="text-gray-400">•</span>
            <span className="text-gray-600 text-sm">{tailor.deliveryTime}</span>
          </div>
        </div>
        {isSelected && (
          <span className="bg-[#7C3AED] text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
            <HiCheck size={14} /> Selected
          </span>
        )}
      </div>

      {/* Scores */}
      <div className="flex gap-4 mb-3">
        {tailor.scores.map((score, index) => (
          <div key={index} className="text-center">
            <div className="font-semibold text-[#222] text-sm">{score}%</div>
            <div className="text-xs text-gray-400">{scoreLabels[index]}</div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">{tailor.capacity}</span>
        <div className="flex gap-2">
          {tailor.specialties.map((specialty) => (
            <span key={specialty} className="text-xs bg-[#F3E8FF] text-[#7C3AED] px-2 py-1 rounded-full">
              {specialty}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TailorCard;