import { useState } from "react";
import TailorFilterBar from "./TailorFilterBar";
import TailorStats from "./TailorStats";
import TailorCard from "./TailorCard";
import { TAILOR_LIST } from "../../data/tailorData";

export default function TailorListing({ searchTerm, setSearchTerm }) {
  const [activeFilter, setActiveFilter] = useState("All");

  // Filter tailors based on search and filter
  const filteredTailors = TAILOR_LIST.filter((tailor) => {
    const matchesSearch = 
      tailor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tailor.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tailor.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesFilter = activeFilter === "All" || 
                          tailor.specialties.includes(activeFilter);
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div>
      <TailorStats count={filteredTailors.length} />

      <TailorFilterBar 
        activeFilter={activeFilter} 
        setActiveFilter={setActiveFilter} 
      />

      <div className="space-y-4">
        {filteredTailors.length > 0 ? (
          filteredTailors.map((tailor) => (
            <TailorCard key={tailor.id} tailor={tailor} />
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-[#9CA3AF]">No tailors found matching your criteria</p>
            <button
              onClick={() => {
                setActiveFilter("All");
                setSearchTerm("");
              }}
              className="mt-4 text-[#7C5CFC] font-semibold hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}