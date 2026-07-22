import { HiMenu, HiBell, HiOutlineScissors } from "react-icons/hi";

export default function MobileHeader({ setSidebarOpen }) {
  return (
    <div className="flex lg:hidden items-center justify-between px-4 py-3 bg-white border-b border-[#F0E8F8] sticky top-0 z-20">
      <button onClick={() => setSidebarOpen(true)} className="p-1">
        <HiMenu size={24} className="text-[#374151]" />
      </button>
      <div className="flex items-center gap-2">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center"
          style={{ background: "linear-gradient(135deg,#8B5CF6,#C084FC)" }}
        >
          <HiOutlineScissors className="text-white text-sm" />
        </div>
        <span className="text-lg font-bold">
          <span className="text-[#7C5CFC]">Silai</span>
          <span className="text-[#C9A0F5]">Connect</span>
        </span>
      </div>
      <button className="relative p-1">
        <HiBell size={22} className="text-[#374151]" />
        <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 text-white text-[8px] flex items-center justify-center font-bold">
          2
        </span>
      </button>
    </div>
  );
}