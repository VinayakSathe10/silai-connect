const AIPreferencesSidebar = ({
    sleeveType,
    setSleeveType,
    neckDesign,
    setNeckDesign,
    occasion,
    setOccasion,
    style,
    setStyle,
    onApplyFilters,
    className = "",
  }) => {
    const designStyles = ["Traditional", "Modern", "Fusion"];
  
    const sleeveOptions = ["Any", "Sleeveless", "Short Sleeve", "3/4 Sleeve", "Full Sleeve", "Puff Sleeve"];
    const neckOptions = ["Any", "Round Neck", "Boat Neck", "Square Neck", "V Neck", "Halter Neck"];
    const occasionOptions = ["Any", "Wedding", "Formal", "Casual", "Party", "Daily Wear"];
  
    return (
      <div className={`bg-white rounded-2xl p-6 shadow-sm border border-gray-100 ${className}`}>
        <h3 className="font-bold text-[#222] text-lg mb-4">Design Preferences</h3>
  
        {/* Sleeve Type */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-[#222] block mb-2">
            Sleeve Type
          </label>
          <select
            value={sleeveType}
            onChange={(e) => setSleeveType(e.target.value)}
            className="w-full px-4 py-2.5 bg-[#EFF1F4] rounded-lg outline-none text-sm focus:ring-2 focus:ring-[#7C3AED] transition"
          >
            {sleeveOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
  
        {/* Neck Design */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-[#222] block mb-2">
            Neck Design
          </label>
          <select
            value={neckDesign}
            onChange={(e) => setNeckDesign(e.target.value)}
            className="w-full px-4 py-2.5 bg-[#EFF1F4] rounded-lg outline-none text-sm focus:ring-2 focus:ring-[#7C3AED] transition"
          >
            {neckOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
  
        {/* Occasion */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-[#222] block mb-2">
            Occasion
          </label>
          <select
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            className="w-full px-4 py-2.5 bg-[#EFF1F4] rounded-lg outline-none text-sm focus:ring-2 focus:ring-[#7C3AED] transition"
          >
            {occasionOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
  
        {/* Style */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-[#222] block mb-2">
            Style
          </label>
          <div className="flex flex-wrap gap-2">
            {designStyles.map((styleOption) => (
              <button
                key={styleOption}
                onClick={() => setStyle(styleOption)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  style === styleOption
                    ? "bg-[#7C3AED] text-white"
                    : "bg-[#EFF1F4] text-[#475569] hover:bg-gray-300"
                }`}
              >
                {styleOption}
              </button>
            ))}
          </div>
        </div>
  
        <button
          onClick={onApplyFilters}
          className="w-full py-3 bg-[#7C3AED] text-white rounded-full font-semibold hover:bg-[#6D28D9] transition"
        >
          Apply Filters
        </button>
      </div>
    );
  };
  
  export default AIPreferencesSidebar;