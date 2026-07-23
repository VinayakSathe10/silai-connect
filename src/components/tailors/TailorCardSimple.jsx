export default function TailorCardSimple({ tailor }) {
    return (
      <div className="rounded-xl overflow-hidden bg-white border border-[#F0E8F8] p-5">
        {/* Value Pick Badge */}
        {tailor.valuePick && (
          <div className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold bg-[#ECFDF5] text-[#10B981]">
            Value Pick
          </div>
        )}
  
        {/* Name and Location */}
        <h3 className="text-lg font-bold text-[#1A1A1A]">{tailor.name}</h3>
        <p className="text-xs text-[#9CA3AF] mb-2">{tailor.location}</p>
  
        {/* Rating and Experience */}
        <div className="flex items-center gap-1 text-sm mb-2">
          <span className="font-semibold">{tailor.rating}</span>
          <span className="text-[#9CA3AF]">({tailor.reviews})</span>
          <span className="text-[#9CA3AF]">·</span>
          <span className="text-[#374151]">{tailor.experience}</span>
          <span className="text-[#9CA3AF]">·</span>
          <span className="text-[#374151]">{tailor.orders}</span>
        </div>
  
        {/* Description */}
        <p className="text-sm text-[#6B7280] mb-3">{tailor.description}</p>
  
        {/* Specialties */}
        <div className="flex flex-wrap gap-2 mb-3">
          {tailor.specialties.map((specialty) => (
            <span key={specialty} className="text-xs font-medium px-3 py-1 rounded-full bg-[#F5F3FF] text-[#7C5CFC]">
              {specialty}
            </span>
          ))}
        </div>
  
        {/* Details */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-[#374151] mb-3">
          <span>{tailor.deliveryTime}</span>
          <span>{tailor.distance}</span>
          <span>{tailor.startingPrice}</span>
          <span className={`px-2 py-0.5 rounded-full font-medium ${
            tailor.availability === "Available Today" 
              ? "bg-[#ECFDF5] text-[#10B981]" 
              : "bg-[#FEF3C7] text-[#F59E0B]"
          }`}>
            {tailor.availability}
          </span>
        </div>
  
        {/* Price */}
        <p className="text-lg font-bold text-[#7C5CFC] mb-4">{tailor.price}</p>
  
        {/* Buttons */}
        <div className="flex gap-3">
          <button className="flex-1 py-2.5 rounded-full text-white text-sm font-semibold bg-gradient-to-r from-[#7C5CFC] to-[#A855F7]">
            View Profile
          </button>
          <button className="flex-1 py-2.5 rounded-full text-[#7C5CFC] text-sm font-semibold bg-[#F5F3FF] border border-[#EDE9FE]">
            Contact
          </button>
        </div>
      </div>
    );
  }