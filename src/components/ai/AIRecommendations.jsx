import { HiStar, HiCurrencyRupee, HiHeart } from "react-icons/hi";

const AIRecommendations = ({ recommendations }) => {
  if (!recommendations || recommendations.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h3 className="font-semibold text-[#222] text-lg mb-4">✨ AI Recommendations</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {recommendations.map((design) => (
          <div
            key={design.id}
            className="bg-[#FAF6FB] rounded-xl overflow-hidden hover:shadow-md transition border border-gray-100 group"
          >
            <div className="relative">
              <img
                src={design.image}
                alt={design.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <button className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition">
                <HiHeart className="text-gray-400 hover:text-red-500 transition" size={18} />
              </button>
            </div>
            <div className="p-4">
              <h4 className="font-semibold text-[#222]">{design.title}</h4>
              <p className="text-sm text-gray-500 mt-1">{design.description}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs bg-[#F3E8FF] text-[#7C3AED] px-2 py-1 rounded-full">
                  {design.occasion}
                </span>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                <div className="flex items-center gap-1 text-[#7C3AED] font-bold">
                  <HiCurrencyRupee size={16} />
                  <span>{design.price}</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <HiStar className="text-yellow-400" size={14} />
                  <span>{design.rating}</span>
                  <span>({design.reviews})</span>
                </div>
              </div>
              <button className="w-full mt-3 py-2 bg-[#F3E8FF] text-[#7C3AED] rounded-full font-medium hover:bg-[#EAD7FF] transition text-sm">
                Choose Design
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AIRecommendations;