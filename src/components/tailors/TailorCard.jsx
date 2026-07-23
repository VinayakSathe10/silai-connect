import { useState } from 'react';
import { 
  FaStar, 
  FaMapMarkerAlt, 
  FaClock, 
  FaAward, 
  FaCheckCircle 
} from 'react-icons/fa';
import { FiHeart, FiMapPin } from 'react-icons/fi';

export default function TailorCard({ tailor }) {
  const [isFavorite, setIsFavorite] = useState(false);
  
  const {
    id,
    name,
    location,
    rating,
    reviews,
    experience,
    orders,
    description,
    specialties,
    deliveryTime,
    distance,
    price,
    availability,
    isPremium,
    isVerified,
    isTopRated,
    hasFastDelivery,
    image
  } = tailor;

  const getInitials = (name) => {
    if (!name) return '?';
    return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
  };

  const handleCardClick = () => {
    // Navigate to tailor details page
    console.log(`Navigate to tailor ${id} - ${name}`);
  };

  return (
    <div 
      className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer"
      onClick={handleCardClick}
    >
      {/* Header - Name, Rating, Location */}
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            {/* Profile Image */}
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center text-purple-700 font-bold text-sm flex-shrink-0 overflow-hidden">
              {image ? (
                <img src={image} alt={name} className="w-full h-full object-cover" />
              ) : (
                getInitials(name)
              )}
            </div>
            <div>
              <h3 className="font-semibold text-[#1A1A1A] text-base">{name}</h3>
              <div className="flex items-center gap-1 text-sm text-[#6B7280]">
                <FiMapPin size={14} className="text-[#9CA3AF]" />
                <span>{location}</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Favorite Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          className="p-1.5 hover:bg-gray-100 rounded-full transition"
        >
          <FiHeart 
            size={20}
            fill={isFavorite ? "#7C5CFC" : "none"} 
            stroke={isFavorite ? "#7C5CFC" : "#9CA3AF"}
            className="transition-colors"
          />
        </button>
      </div>

      {/* Rating & Stats */}
      <div className="flex items-center gap-4 mb-2 ml-14">
        <div className="flex items-center gap-1">
          <FaStar size={16} className="text-yellow-400" />
          <span className="font-semibold text-[#1A1A1A] text-sm">{rating}</span>
          <span className="text-[#9CA3AF] text-sm">({reviews})</span>
        </div>
        <div className="w-1 h-1 rounded-full bg-[#D1D5DB]"></div>
        <span className="text-[#6B7280] text-sm">{experience} yrs exp</span>
        <div className="w-1 h-1 rounded-full bg-[#D1D5DB]"></div>
        <span className="text-[#6B7280] text-sm">{orders} orders</span>
      </div>

      {/* Description */}
      <p className="text-[#6B7280] text-sm mb-3 ml-14 line-clamp-2">{description}</p>

      {/* Service Tags */}
      {specialties && specialties.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3 ml-14">
          {specialties.map((service, index) => (
            <span 
              key={index}
              className="px-3 py-1 bg-[#F5F3FF] text-[#7C5CFC] rounded-full text-xs font-medium"
            >
              {service}
            </span>
          ))}
        </div>
      )}

      {/* Bottom Row - Time, Distance, Price, Availability */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 ml-14 text-sm">
        {/* Delivery Time */}
        <div className="flex items-center gap-1.5">
          <FaClock size={15} className="text-[#9CA3AF]" />
          <span className="text-[#1A1A1A]">{deliveryTime}</span>
        </div>

        {/* Distance */}
        <div className="flex items-center gap-1.5">
          <FaMapMarkerAlt size={15} className="text-[#9CA3AF]" />
          <span className="text-[#1A1A1A]">{distance}</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-1.5">
          <span className="font-semibold text-[#1A1A1A]">From {price}</span>
        </div>

        {/* Availability Badge */}
        {availability === 'Available Today' && (
          <span className="px-2.5 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-medium">
            Available Today
          </span>
        )}
      </div>

      {/* Badges */}
      <div className="flex flex-wrap items-center gap-2 ml-14 mt-3 pt-3 border-t border-[#F3F4F6]">
        {isPremium && (
          <span className="px-3 py-0.5 bg-gradient-to-r from-[#7C5CFC] to-[#A855F7] text-white rounded-full text-xs font-medium flex items-center gap-1">
            <FaAward size={12} />
            Premium
          </span>
        )}
        {isVerified && (
          <span className="px-3 py-0.5 bg-blue-50 text-blue-600 rounded-full text-xs font-medium flex items-center gap-1">
            <FaCheckCircle size={12} />
            Verified
          </span>
        )}
        {isTopRated && (
          <span className="px-3 py-0.5 bg-amber-50 text-amber-600 rounded-full text-xs font-medium flex items-center gap-1">
            <FaStar size={12} className="text-amber-400" />
            Top Rated
          </span>
        )}
        {hasFastDelivery && (
          <span className="px-3 py-0.5 bg-purple-50 text-purple-600 rounded-full text-xs font-medium">
            Fast Delivery
          </span>
        )}
      </div>
    </div>
  );
}

