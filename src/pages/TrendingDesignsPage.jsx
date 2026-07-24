// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   HiArrowLeft,
//   HiOutlineSearch,
//   HiOutlineFilter,
// } from "react-icons/hi";
// import { BsGrid, BsList } from "react-icons/bs";

// import DesignCard from "../components/designs/DesignCard";
// import FilterSidebar from "../components/designs/FilterSidebar";
// import MobileFilterModal from "../components/designs/MobileFilterModal";
// import CategoryFilter from "../components/designs/CategoryFilter";
// import { DESIGN_LIST } from "../data/designData";

// const TrendingDesignsPage = () => {
//   const navigate = useNavigate();
//   const [searchTerm, setSearchTerm] = useState("");
//   const [activeCategory, setActiveCategory] = useState("All");
//   const [viewMode, setViewMode] = useState("grid");
//   const [showMobileFilters, setShowMobileFilters] = useState(false);
//   const [sortBy, setSortBy] = useState("popular");

//   const [filters, setFilters] = useState({
//     priceRange: "all",
//     sleeveType: "all",
//     neckDesign: "all",
//     minRating: 0,
//   });

//   const categories = [
//     "All",
//     "Bridal",
//     "Formal",
//     "Casual",
//     "Festive",
//     "Trending",
//     "New",
//     "Popular",
//   ];

//   // Filter designs
//   const filteredDesigns = DESIGN_LIST.filter((design) => {
//     const matchesSearch =
//       design.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       design.designer.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       design.category.toLowerCase().includes(searchTerm.toLowerCase());

//     const matchesCategory =
//       activeCategory === "All" || design.category === activeCategory;

//     const matchesPrice =
//       filters.priceRange === "all" ||
//       (filters.priceRange === "under800" && design.price < 800) ||
//       (filters.priceRange === "800to1500" &&
//         design.price >= 800 &&
//         design.price <= 1500) ||
//       (filters.priceRange === "1500to2500" &&
//         design.price >= 1500 &&
//         design.price <= 2500) ||
//       (filters.priceRange === "above2500" && design.price > 2500);

//     const matchesSleeve =
//       filters.sleeveType === "all" || design.sleeveType === filters.sleeveType;

//     const matchesNeck =
//       filters.neckDesign === "all" || design.neckDesign === filters.neckDesign;

//     const matchesRating = design.rating >= filters.minRating;

//     return (
//       matchesSearch &&
//       matchesCategory &&
//       matchesPrice &&
//       matchesSleeve &&
//       matchesNeck &&
//       matchesRating
//     );
//   });

//   // Sort designs
//   const sortedDesigns = [...filteredDesigns].sort((a, b) => {
//     switch (sortBy) {
//       case "price-low":
//         return a.price - b.price;
//       case "price-high":
//         return b.price - a.price;
//       case "rating":
//         return b.rating - a.rating;
//       case "newest":
//         return b.id - a.id;
//       default:
//         return b.orders - a.orders;
//     }
//   });

//   return (
//     <div className="min-h-screen bg-[#FAF6FB]">
//       {/* ===== STICKY HEADER ===== */}
//       <div className="sticky top-0 z-40 bg-[#FAF6FB] shadow-sm">
//         <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4">
//           <div className="flex items-center gap-4">
//             <button
//               onClick={() => navigate("/dashboard")}
//               className="p-2 hover:bg-gray-100 rounded-full transition"
//             >
//               <HiArrowLeft size={24} />
//             </button>

//             <h1 className="text-2xl sm:text-3xl font-bold text-[#222] flex-1">
//               Trending Designs
//             </h1>

//             <button
//               onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
//               className="p-2 hover:bg-gray-100 rounded-full transition hidden sm:block"
//             >
//               {viewMode === "grid" ? (
//                 <BsList size={20} />
//               ) : (
//                 <BsGrid size={20} />
//               )}
//             </button>
//           </div>

//           {/* Search Bar */}
//           <div className="relative mt-4">
//             <HiOutlineSearch
//               className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
//               size={20}
//             />
//             <input
//               type="text"
//               placeholder="Search designs, tailors..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full h-12 rounded-full bg-[#EFF1F4] border-none outline-none pl-12 pr-4 text-base placeholder:text-gray-400 focus:ring-2 focus:ring-[#7C3AED] transition"
//             />
//           </div>

//           {/* Categories */}
//           <div className="mt-4">
//             <CategoryFilter
//               categories={categories}
//               activeCategory={activeCategory}
//               setActiveCategory={setActiveCategory}
//             />
//           </div>

//           {/* Mobile Filter Button */}
//           <button
//             onClick={() => setShowMobileFilters(true)}
//             className="lg:hidden flex items-center gap-2 mt-4 px-4 py-2.5 bg-[#F3E8FF] rounded-full text-[#7C3AED] font-medium hover:bg-[#EAD7FF] transition w-full justify-center"
//           >
//             <HiOutlineFilter size={18} />
//             Filters
//           </button>
//         </div>
//       </div>

//       {/* ===== MAIN CONTENT ===== */}
//       <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
//         <div className="flex gap-8">
//           {/* Sidebar Filters - Desktop */}
//           <FilterSidebar filters={filters} setFilters={setFilters} />

//           {/* Main Content Area */}
//           <div className="flex-1 min-w-0">
//             {/* Results Header */}
//             <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
//               <p className="text-gray-500 text-sm sm:text-base">
//                 <span className="font-semibold text-[#222]">
//                   {sortedDesigns.length}
//                 </span>{" "}
//                 designs found
//               </p>

//               <div className="flex items-center gap-2 w-full sm:w-auto">
//                 <span className="text-sm text-gray-500 whitespace-nowrap">
//                   Sort by:
//                 </span>
//                 <select
//                   value={sortBy}
//                   onChange={(e) => setSortBy(e.target.value)}
//                   className="flex-1 sm:flex-none bg-white border border-gray-200 rounded-full px-4 py-2 text-sm outline-none focus:border-[#7C3AED] transition"
//                 >
//                   <option value="popular">Popular</option>
//                   <option value="price-low">Price: Low to High</option>
//                   <option value="price-high">Price: High to Low</option>
//                   <option value="rating">Top Rated</option>
//                   <option value="newest">Newest</option>
//                 </select>
//               </div>
//             </div>

//             {/* Designs Grid */}
//             {sortedDesigns.length > 0 ? (
//               <div
//                 className={`grid gap-4 ${
//                   viewMode === "grid"
//                     ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
//                     : "grid-cols-1"
//                 }`}
//               >
//                 {sortedDesigns.map((design) => (
//                   <DesignCard key={design.id} design={design} />
//                 ))}
//               </div>
//             ) : (
//               <div className="bg-white rounded-2xl p-12 sm:p-16 text-center">
//                 <div className="text-6xl mb-4">🔍</div>
//                 <h2 className="text-xl font-semibold text-gray-500">
//                   No designs found
//                 </h2>
//                 <p className="text-gray-400 mt-2 text-sm">
//                   Try adjusting your filters or search term
//                 </p>
//                 <button
//                   onClick={() => {
//                     setSearchTerm("");
//                     setActiveCategory("All");
//                     setFilters({
//                       priceRange: "all",
//                       sleeveType: "all",
//                       neckDesign: "all",
//                       minRating: 0,
//                     });
//                   }}
//                   className="mt-4 px-6 py-2 bg-[#7C3AED] text-white rounded-full text-sm font-medium hover:bg-[#6D28D9] transition"
//                 >
//                   Clear all filters
//                 </button>
//               </div>
//             )}

//             {/* Load More Button */}
//             {sortedDesigns.length > 0 && sortedDesigns.length >= 9 && (
//               <div className="text-center mt-8">
//                 <button className="px-8 py-3 bg-[#7C3AED] text-white rounded-full font-medium hover:bg-[#6D28D9] transition shadow-md hover:shadow-lg">
//                   Load More Designs
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Mobile Filter Modal */}
//       <MobileFilterModal
//         isOpen={showMobileFilters}
//         onClose={() => setShowMobileFilters(false)}
//         filters={filters}
//         setFilters={setFilters}
//       />
//     </div>
//   );
// };

// export default TrendingDesignsPage;


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  HiArrowLeft,
  HiOutlineSearch,
  HiOutlineFilter,
} from "react-icons/hi";
import { BsGrid, BsList } from "react-icons/bs";

import DesignCard from "../components/designs/DesignCard";
import FilterSidebar from "../components/designs/FilterSidebar";
import MobileFilterModal from "../components/designs/MobileFilterModal";
import CategoryFilter from "../components/designs/CategoryFilter";
import AIAssistantBanner from "../components/common/AIAssistantBanner";
import { DESIGN_LIST } from "../data/designData";

const TrendingDesignsPage = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [sortBy, setSortBy] = useState("popular");

  const [filters, setFilters] = useState({
    priceRange: "all",
    sleeveType: "all",
    neckDesign: "all",
    minRating: 0,
  });

  const categories = [
    "All",
    "Bridal",
    "Formal",
    "Casual",
    "Festive",
    "Trending",
    "New",
    "Popular",
  ];

  // Filter designs
  const filteredDesigns = DESIGN_LIST.filter((design) => {
    const matchesSearch =
      design.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      design.designer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      design.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      activeCategory === "All" || design.category === activeCategory;

    const matchesPrice =
      filters.priceRange === "all" ||
      (filters.priceRange === "under800" && design.price < 800) ||
      (filters.priceRange === "800to1500" &&
        design.price >= 800 &&
        design.price <= 1500) ||
      (filters.priceRange === "1500to2500" &&
        design.price >= 1500 &&
        design.price <= 2500) ||
      (filters.priceRange === "above2500" && design.price > 2500);

    const matchesSleeve =
      filters.sleeveType === "all" || design.sleeveType === filters.sleeveType;

    const matchesNeck =
      filters.neckDesign === "all" || design.neckDesign === filters.neckDesign;

    const matchesRating = design.rating >= filters.minRating;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesPrice &&
      matchesSleeve &&
      matchesNeck &&
      matchesRating
    );
  });

  // Sort designs
  const sortedDesigns = [...filteredDesigns].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      case "newest":
        return b.id - a.id;
      default:
        return b.orders - a.orders;
    }
  });

  return (
    <div className="min-h-screen bg-[#FAF6FB]">
      {/* ===== STICKY HEADER ===== */}
      <div className="sticky top-0 z-40 bg-[#FAF6FB] shadow-sm">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="p-2 hover:bg-gray-100 rounded-full transition"
            >
              <HiArrowLeft size={24} />
            </button>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#222] flex-1">
              Trending Designs
            </h1>

            <button
              onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
              className="p-2 hover:bg-gray-100 rounded-full transition hidden sm:block"
            >
              {viewMode === "grid" ? (
                <BsList size={20} />
              ) : (
                <BsGrid size={20} />
              )}
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative mt-4">
            <HiOutlineSearch
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search designs, tailors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-12 rounded-full bg-[#EFF1F4] border-none outline-none pl-12 pr-4 text-base placeholder:text-gray-400 focus:ring-2 focus:ring-[#7C3AED] transition"
            />
          </div>

          {/* Categories */}
          <div className="mt-4">
            <CategoryFilter
              categories={categories}
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
            />
          </div>

          {/* Mobile Filter Button */}
          <button
            onClick={() => setShowMobileFilters(true)}
            className="lg:hidden flex items-center gap-2 mt-4 px-4 py-2.5 bg-[#F3E8FF] rounded-full text-[#7C3AED] font-medium hover:bg-[#EAD7FF] transition w-full justify-center"
          >
            <HiOutlineFilter size={18} />
            Filters
          </button>
        </div>
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
        <div className="flex gap-8">
          {/* Sidebar Filters - Desktop */}
          <FilterSidebar filters={filters} setFilters={setFilters} />
          

          {/* Main Content Area */}
          <div className="flex-1 min-w-0">
            {/* AI Assistant Banner */}
            <AIAssistantBanner className="mb-6" />

            {/* Results Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <p className="text-gray-500 text-sm sm:text-base">
                <span className="font-semibold text-[#222]">
                  {sortedDesigns.length}
                </span>{" "}
                designs found
              </p>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <span className="text-sm text-gray-500 whitespace-nowrap">
                  Sort by:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="flex-1 sm:flex-none bg-white border border-gray-200 rounded-full px-4 py-2 text-sm outline-none focus:border-[#7C3AED] transition"
                >
                  <option value="popular">Popular</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="newest">Newest</option>
                </select>
              </div>
            </div>

            {/* Designs Grid */}
            {sortedDesigns.length > 0 ? (
              <div
                className={`grid gap-4 ${
                  viewMode === "grid"
                    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                    : "grid-cols-1"
                }`}
              >
                {sortedDesigns.map((design) => (
                  <DesignCard key={design.id} design={design} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 sm:p-16 text-center">
                <div className="text-6xl mb-4">🔍</div>
                <h2 className="text-xl font-semibold text-gray-500">
                  No designs found
                </h2>
                <p className="text-gray-400 mt-2 text-sm">
                  Try adjusting your filters or search term
                </p>
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setActiveCategory("All");
                    setFilters({
                      priceRange: "all",
                      sleeveType: "all",
                      neckDesign: "all",
                      minRating: 0,
                    });
                  }}
                  className="mt-4 px-6 py-2 bg-[#7C3AED] text-white rounded-full text-sm font-medium hover:bg-[#6D28D9] transition"
                >
                  Clear all filters
                </button>
              </div>
            )}

            {/* Load More Button */}
            {sortedDesigns.length > 0 && sortedDesigns.length >= 9 && (
              <div className="text-center mt-8">
                <button className="px-8 py-3 bg-[#7C3AED] text-white rounded-full font-medium hover:bg-[#6D28D9] transition shadow-md hover:shadow-lg">
                  Load More Designs
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Modal */}
      <MobileFilterModal
        isOpen={showMobileFilters}
        onClose={() => setShowMobileFilters(false)}
        filters={filters}
        setFilters={setFilters}
      />
    </div>
  );
};

export default TrendingDesignsPage;