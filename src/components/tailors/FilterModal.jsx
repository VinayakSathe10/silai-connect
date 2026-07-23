import { useState, useEffect } from "react";
import { HiX } from "react-icons/hi";

export default function FilterModal({ isOpen, onClose, filters, setFilters, onApply }) {
  const [tempFilters, setTempFilters] = useState(filters);

  useEffect(() => {
    setTempFilters(filters);
  }, [filters]);

  if (!isOpen) return null;

  const handleReset = () => {
    setTempFilters({
      minRating: 0,
      maxPrice: 1000,
      availability: "all"
    });
  };

  const handleApply = () => {
    setFilters(tempFilters);
    onApply();
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-50"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-[#1A1A1A]">Filter Tailors</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-100 transition"
            >
              <HiX size={22} className="text-[#374151]" />
            </button>
          </div>

          {/* Minimum Rating */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-[#1A1A1A] mb-3">Minimum Rating</h3>
            <div className="flex flex-wrap gap-2">
              {[
                { label: "Any", value: 0 },
                { label: "4+", value: 4 },
                { label: "4.5+", value: 4.5 },
                { label: "4.8+", value: 4.8 },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setTempFilters({ ...tempFilters, minRating: option.value })}
                  className={`
                    px-5 py-2 rounded-full text-sm font-medium transition
                    ${tempFilters.minRating === option.value 
                      ? "bg-[#7C5CFC] text-white" 
                      : "bg-[#F3F4F6] text-[#6B7280] hover:bg-gray-200"
                    }
                  `}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Max Starting Price */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-[#1A1A1A] mb-3">
              Max Starting Price: ₹{tempFilters.maxPrice}
            </h3>
            <div className="relative">
              <div className="flex justify-between text-xs text-[#9CA3AF] mb-1">
                <span>₹200</span>
                <span>₹1000</span>
              </div>
              <input
                type="range"
                min="200"
                max="1000"
                step="50"
                value={tempFilters.maxPrice}
                onChange={(e) => setTempFilters({ 
                  ...tempFilters, 
                  maxPrice: parseInt(e.target.value) 
                })}
                className="w-full h-2 rounded-full appearance-none"
                style={{
                  background: `linear-gradient(to right, #7C5CFC 0%, #7C5CFC ${((tempFilters.maxPrice - 200) / 800) * 100}%, #E5E7EB ${((tempFilters.maxPrice - 200) / 800) * 100}%, #E5E7EB 100%)`
                }}
              />
            </div>
          </div>

          {/* Availability */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-[#1A1A1A] mb-3">Availability</h3>
            <div className="flex flex-wrap gap-2">
              {[
                { label: "All", value: "all" },
                { label: "Available Today Only", value: "today" },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setTempFilters({ ...tempFilters, availability: option.value })}
                  className={`
                    px-5 py-2 rounded-full text-sm font-medium transition
                    ${tempFilters.availability === option.value 
                      ? "bg-[#7C5CFC] text-white" 
                      : "bg-[#F3F4F6] text-[#6B7280] hover:bg-gray-200"
                    }
                  `}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-3 border-t border-[#F0E8F8]">
            <button
              onClick={handleReset}
              className="flex-1 py-3 rounded-full text-[#6B7280] font-semibold bg-[#F3F4F6] hover:bg-gray-200 transition"
            >
              Reset
            </button>
            <button
              onClick={handleApply}
              className="flex-1 py-3 rounded-full text-white font-semibold transition hover:opacity-90"
              style={{ background: "linear-gradient(135deg,#7C5CFC,#A855F7)" }}
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </>
  );
}