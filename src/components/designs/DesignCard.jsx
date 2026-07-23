import { useNavigate } from "react-router-dom";
import { HiStar, HiUser, HiCurrencyRupee } from "react-icons/hi";

const DesignCard = ({ design }) => {
  const navigate = useNavigate();

  if (!design || typeof design !== 'object') {
    return null;
  }

  const handleClick = () => {
    if (design.id) {
      navigate(`/design/${design.id}`);
    }
  };

  return (
    <div 
      className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 group cursor-pointer"
      onClick={handleClick}
    >
      <div className="relative overflow-hidden">
        <img
          src={design.image || 'https://via.placeholder.com/400x300'}
          alt={design.title || 'Design'}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold text-[#7C3AED] shadow-sm">
          {design.category || 'Design'}
        </span>
      </div>
      
      <div className="p-5">
        <h3 className="font-semibold text-[#222] text-lg line-clamp-1">
          {design.title || 'Untitled Design'}
        </h3>
        <p className="text-sm text-[#7C3AED] font-medium mt-1">
          by {design.designer || 'Unknown Designer'}
        </p>
        
        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center gap-1">
            <HiStar className="text-yellow-400" size={16} />
            <span className="font-semibold text-[#222]">{design.rating || 0}</span>
          </div>
          <span className="text-gray-300">•</span>
          <span className="text-sm text-gray-500">
            ({design.reviewCount || 0} reviews)  {/* Changed from 'reviews' to 'reviewCount' */}
          </span>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-1 text-[#7C3AED] font-bold text-lg">
            <HiCurrencyRupee size={18} />
            <span>₹{design.price || 0}</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-gray-500">
            <HiUser size={16} />
            <span>{design.orders || 0} orders</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignCard;