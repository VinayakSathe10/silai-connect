import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  HiArrowLeft,
  HiLocationMarker,
  HiOutlineSearch,
  HiOutlineFilter,
} from "react-icons/hi";
import TailorCard from "../components/tailors/TailorCard";
import FilterModal from "../components/tailors/FilterModal";
import { TAILOR_LIST } from "../data/tailorData";

export default function TailorPage() {
  const navigate = useNavigate();

  const [activeFilter, setActiveFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [filters, setFilters] = useState({
    minRating: 0,
    maxPrice: 1000,
    availability: "all",
  });

  const filterOptions = [
    "All",
    "Bridal Blouse",
    "Designer Blouse",
    "Simple Blouse",
    "Embroidery",
    "Saree Blouse",
    "Lehenga",
    "Salwar Kameez",
  ];

  const sortOptions = [
    "Top Rated",
    "Nearest",
    "Price",
    "Popular",
  ];

  const [activeSort, setActiveSort] = useState("Top Rated");

  const filteredTailors = TAILOR_LIST.filter((tailor) => {
    const matchesSearch =
      tailor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tailor.description
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      tailor.specialties.some((s) =>
        s.toLowerCase().includes(searchTerm.toLowerCase())
      );

    const matchesFilter =
      activeFilter === "All" ||
      tailor.specialties.includes(activeFilter);

    const matchesRating = tailor.rating >= filters.minRating;

    const matchesPrice =
      parseFloat(tailor.price.replace(/[₹,]/g, "")) <=
      filters.maxPrice;

    const matchesAvailability =
      filters.availability === "all" ||
      (filters.availability === "today" &&
        tailor.availability === "Available Today");

    return (
      matchesSearch &&
      matchesFilter &&
      matchesRating &&
      matchesPrice &&
      matchesAvailability
    );
  });

  return (
    <div
      className="min-h-screen bg-[#FAF6FB]"
      style={{
        fontFamily:
          "'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* ================= STICKY TOP ================= */}

      <div className="sticky top-0 z-50 bg-[#FAF6FB] shadow-sm">
        <div className="max-w-[1350px] mx-auto px-6 pt-6 pb-5">
          <div className="sticky top-0 z-30 bg-[#FAF6FB]">
            <div className="max-w-[1350px] mx-auto px-6 pt-6 pb-5">
              <div className="flex justify-between items-start">
                {/* Left */}
                <div className="flex gap-4">
                  <button
                    onClick={() => navigate("/dashboard")}
                    className="mt-2"
                  >
                    <HiArrowLeft
                      className="text-[#222]"
                      size={28}
                    />
                  </button>

                  <div>
                    <h1 className="text-[38px] font-bold leading-none text-[#222]">
                      Find a Tailor
                    </h1>

                    <div className="flex items-center gap-1 mt-3 text-[#7C3AED]">
                      <HiLocationMarker size={16} />

                      <span className="text-[16px] font-medium">
                        Indiranagar, Bangalore
                      </span>
                    </div>
                  </div>
                </div>

                {/* Filter */}
                <button
                  onClick={() => setIsFilterOpen(true)}
                  className="flex items-center gap-2 bg-[#F3E8FF] hover:bg-[#EAD7FF] transition px-5 py-3 rounded-full text-[#7C3AED] font-semibold"
                >
                  <HiOutlineFilter size={18} />
                  Filters
                </button>
              </div>
            </div>
          </div>

          {/* ================= CONTENT ================= */}

          <div className="max-w-[1350px] mx-auto px-6 pb-10">
            {/* SEARCH */}
            <div className="relative mb-7">
              <HiOutlineSearch
                className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400"
                size={24}
              />

              <input
                type="text"
                placeholder="Search tailors by name or specialty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-16 rounded-full bg-[#EFF1F4] border-none outline-none pl-16 pr-5 text-[18px] placeholder:text-gray-400"
              />
            </div>

            {/* CATEGORY */}
            <div className="flex gap-3 overflow-x-auto pb-5 no-scrollbar">
              {filterOptions.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`whitespace-nowrap rounded-full px-6 py-3 text-[15px] font-medium transition ${
                    activeFilter === filter
                      ? "bg-[#7C3AED] text-white"
                      : "bg-[#ECECEC] text-[#475569]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* COUNT + SORT */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-500 text-lg">
                {filteredTailors.length} tailors
              </p>

              <div className="flex gap-3">
                {sortOptions.map((item) => (
                  <button
                    key={item}
                    onClick={() => setActiveSort(item)}
                    className={`rounded-full px-5 py-2 font-medium transition ${
                      activeSort === item
                        ? "bg-[#7C3AED] text-white"
                        : "bg-[#ECECEC] text-[#475569]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= SCROLLABLE CARDS ================= */}

      <div className="max-w-[1350px] mx-auto px-6 py-6">
        <div className="space-y-5">
          {filteredTailors.length > 0 ? (
            filteredTailors.map((tailor) => (
              <TailorCard
                key={tailor.id}
                tailor={tailor}
              />
            ))
          ) : (
            <div className="bg-white rounded-2xl p-16 text-center">
              <h2 className="text-xl font-semibold text-gray-500">
                No Tailors Found
              </h2>
            </div>
          )}
        </div>
      </div>

      <FilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        filters={filters}
        setFilters={setFilters}
        onApply={() => setIsFilterOpen(false)}
      />
    </div>
  );
}