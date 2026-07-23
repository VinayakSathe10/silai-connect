import { FILTERS } from "../../data/tailorData";

export default function TailorFilterBar({ activeFilter, setActiveFilter }) {
  return (
    <div className="mb-6">
      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`
              px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition
              ${activeFilter === filter 
                ? "bg-[#7C5CFC] text-white" 
                : "bg-white text-[#6B7280] hover:bg-gray-50"
              }
            `}
            style={{
              border: activeFilter === filter ? "none" : "1px solid #F0E8F8"
            }}
          >
            {filter}
          </button>
        ))}
      </div>
    </div>
  );
}