

import { HiStar, HiUser, HiCurrencyRupee } from "react-icons/hi";

const DesignCard = ({ design }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 group">
      <div className="relative overflow-hidden">
        <img
          src={design.image}
          alt={design.title}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold text-[#7C3AED] shadow-sm">
          {design.category}
        </span>
      </div>
      
      <div className="p-5">
        <h3 className="font-semibold text-[#222] text-lg line-clamp-1">
          {design.title}
        </h3>
        <p className="text-sm text-[#7C3AED] font-medium mt-1">
          by {design.designer}
        </p>
        
        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center gap-1">
            <HiStar className="text-yellow-400" size={16} />
            <span className="font-semibold text-[#222]">{design.rating}</span>
          </div>
          <span className="text-gray-300">•</span>
          <span className="text-sm text-gray-500">
            ({design.reviews} reviews)
          </span>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-1 text-[#7C3AED] font-bold text-lg">
            <HiCurrencyRupee size={18} />
            <span>{design.price}</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-gray-500">
            <HiUser size={16} />
            <span>{design.orders} orders</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignCard;