import { HiLocationMarker, HiChevronRight } from "react-icons/hi";

export default function DeliveryBar() {
  return (
    <div
      className="flex items-center justify-between px-4 py-3 rounded-xl mb-6 cursor-pointer hover:shadow-sm transition"
      style={{ background: "#fff", border: "1px solid #F0E8F8" }}
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: "#EDE9FE" }}>
          <HiLocationMarker size={18} className="text-[#7C5CFC]" />
        </div>
        <div>
          <p className="text-xs text-[#9CA3AF] leading-none mb-1">Delivering to</p>
          <p className="text-sm sm:text-base font-semibold text-[#1A1A1A] leading-none">
            Indiranagar, Bangalore
          </p>
        </div>
      </div>
      <HiChevronRight size={20} className="text-[#9CA3AF]" />
    </div>
  );
}