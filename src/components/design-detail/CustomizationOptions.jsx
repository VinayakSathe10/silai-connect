const CustomizationOptions = ({
    neckOptions,
    selectedNeck,
    setSelectedNeck,
    sleeveOptions,
    selectedSleeve,
    setSelectedSleeve,
    fabricOptions,
    selectedFabric,
    setSelectedFabric
  }) => {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
        <h3 className="font-semibold text-[#222] text-lg mb-4">Customise Your Design</h3>
        
        {/* Neck Design */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-[#222] block mb-2">
            Neck Design
          </label>
          <div className="flex flex-wrap gap-2">
            {neckOptions.map((option) => (
              <button
                key={option}
                onClick={() => setSelectedNeck(option)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  selectedNeck === option
                    ? "bg-[#7C3AED] text-white"
                    : "bg-[#EFF1F4] text-[#475569] hover:bg-gray-300"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
        
        {/* Sleeve Type */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-[#222] block mb-2">
            Sleeve Type
          </label>
          <div className="flex flex-wrap gap-2">
            {sleeveOptions.map((option) => (
              <button
                key={option}
                onClick={() => setSelectedSleeve(option)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  selectedSleeve === option
                    ? "bg-[#7C3AED] text-white"
                    : "bg-[#EFF1F4] text-[#475569] hover:bg-gray-300"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
        
        {/* Fabric Type */}
        <div>
          <label className="text-sm font-semibold text-[#222] block mb-2">
            Fabric Type <span className="text-xs text-gray-400 font-normal">(Affects pricing)</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {fabricOptions.map((option) => (
              <button
                key={option.name}
                onClick={() => setSelectedFabric(option.name)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  selectedFabric === option.name
                    ? "bg-[#7C3AED] text-white"
                    : "bg-[#EFF1F4] text-[#475569] hover:bg-gray-300"
                } ${option.included ? 'border-2 border-green-500' : ''}`}
              >
                {option.name}
                {option.price > 0 && ` +$${option.price}`}
                {option.included && ' ✓'}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };
  
  export default CustomizationOptions;