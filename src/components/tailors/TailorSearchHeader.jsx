import { HiOutlineSearch } from "react-icons/hi";

export default function TailorSearchHeader({ searchTerm, setSearchTerm }) {
  return (
    <div className="relative mb-6">
      <HiOutlineSearch size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
      <input
        type="text"
        placeholder="Search for tailors, services, or styles..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full pl-12 pr-4 py-3 rounded-xl border border-[#F0E8F8] focus:border-[#7C5CFC] focus:outline-none focus:ring-2 focus:ring-purple-100 transition"
        style={{ background: "#fff" }}
      />
    </div>
  );
}