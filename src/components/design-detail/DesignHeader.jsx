  import { HiStar } from "react-icons/hi";

  const DesignHeader = ({ 
    title, 
    category, 
    rating, 
    reviews, 
    designer, 
    description 
  }) => {
    return (
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-semibold text-[#7C3AED] bg-[#F3E8FF] px-3 py-1 rounded-full">
            {category}
          </span>
        </div>
        
        <h2 className="text-2xl sm:text-3xl font-bold text-[#222] mb-3">
          {title}
        </h2>
        
        <div className="flex items-center gap-3 mb-3">
          <div className="flex items-center gap-1">
            <HiStar className="text-yellow-400" size={18} />
            <span className="font-semibold text-[#222]">{rating}</span>
            <span className="text-gray-500 text-sm">
  ({reviews} reviews)
</span>
          </div>
          <span className="text-gray-300">|</span>
          <span className="text-gray-600 text-sm">by {designer}</span>
        </div>
        
        <p className="text-gray-600 text-sm leading-relaxed">
          {description}
        </p>
      </div>
    );
  };

  export default DesignHeader;