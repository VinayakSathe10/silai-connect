import { HiOutlineX } from "react-icons/hi";
import FilterSidebar from "./FilterSidebar";

const MobileFilterModal = ({ isOpen, onClose, filters, setFilters }) => {
  return (
    <div
      className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div
        className={`absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-10">
          <h2 className="text-xl font-bold text-[#222]">Filters</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition"
          >
            <HiOutlineX size={24} />
          </button>
        </div>
        
        <div className="p-4 overflow-y-auto h-[calc(100vh-70px)] pb-20">
          <FilterSidebar filters={filters} setFilters={setFilters} />
        </div>
      </div>
    </div>
  );
};

export default MobileFilterModal;