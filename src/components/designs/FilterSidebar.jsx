const FilterSidebar = ({ filters, setFilters }) => {
    const filterSections = [
      {
        title: "Price Range",
        name: "priceRange",
        options: [
          { value: "all", label: "All Prices" },
          { value: "under800", label: "Under ₹800" },
          { value: "800to1500", label: "₹800–₹1500" },
          { value: "1500to2500", label: "₹1500–₹2500" },
          { value: "above2500", label: "Above ₹2500" },
        ],
      },
      {
        title: "Sleeve Type",
        name: "sleeveType",
        options: [
          { value: "all", label: "All" },
          { value: "Sleeveless", label: "Sleeveless" },
          { value: "Short Sleeve", label: "Short Sleeve" },
          { value: "3/4 Sleeve", label: "3/4 Sleeve" },
          { value: "Full Sleeve", label: "Full Sleeve" },
          { value: "Puff Sleeve", label: "Puff Sleeve" },
        ],
      },
      {
        title: "Neck Design",
        name: "neckDesign",
        options: [
          { value: "all", label: "All" },
          { value: "Round Neck", label: "Round Neck" },
          { value: "Boat Neck", label: "Boat Neck" },
          { value: "Square Neck", label: "Square Neck" },
          { value: "V Neck", label: "V Neck" },
          { value: "Halter Neck", label: "Halter Neck" },
        ],
      },
      {
        title: "Minimum Rating",
        name: "minRating",
        options: [
          { value: 0, label: "All Ratings" },
          { value: 3, label: "3+ Stars" },
          { value: 4, label: "4+ Stars" },
          { value: 5, label: "5+ Stars" },
        ],
      },
    ];
  
    const handleFilterChange = (sectionName, value) => {
      setFilters((prev) => ({
        ...prev,
        [sectionName]: value,
      }));
    };
  
    return (
      <div className="w-72 flex-shrink-0 hidden lg:block">
        <div className="sticky top-24 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-[#222] mb-6">Filters</h2>
  
          {filterSections.map((section) => (
            <div key={section.title} className="mb-6">
              <h3 className="font-semibold text-[#222] mb-3">{section.title}</h3>
              <div className="space-y-2.5">
                {section.options.map((option) => (
                  <label
                    key={option.value}
                    className="flex items-center gap-3 text-[#475569] cursor-pointer hover:text-[#7C3AED] transition-colors"
                  >
                    <input
                      type="radio"
                      name={section.name}
                      value={option.value}
                      checked={filters[section.name] === option.value}
                      onChange={(e) => {
                        const value = 
                          section.name === "minRating" 
                            ? parseInt(e.target.value) 
                            : e.target.value;
                        handleFilterChange(section.name, value);
                      }}
                      className="w-4 h-4 text-[#7C3AED] accent-[#7C3AED] cursor-pointer"
                    />
                    <span className="text-sm">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
  
          {/* AI Assistant Card */}
          <div className="mt-8 p-4 bg-gradient-to-br from-[#7C3AED] to-[#A78BFA] rounded-xl text-white">
            <p className="font-semibold text-sm">Not sure what to pick?</p>
            <p className="text-xs mt-1 opacity-90 leading-relaxed">
              Let our AI Design Assistant recommend the perfect style
            </p>
            <button className="mt-3 bg-white text-[#7C3AED] px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-50 transition shadow-lg">
              Get Started
            </button>
          </div>
        </div>
      </div>
    );
  };
  
  export default FilterSidebar;