import { HiHeart, HiShare } from "react-icons/hi";

const ActionButtons = ({ onOrderNow, price, porterFee = 49, deliveryFee = 99 }) => {
  const total = price + porterFee + deliveryFee;

  return (
    <div className="flex gap-3 mt-4">
      <button
        onClick={onOrderNow}
        className="flex-1 py-3 bg-[#7C3AED] text-white rounded-full font-semibold hover:bg-[#6D28D9] transition shadow-md"
      >
        Order Now • ₹{total}
      </button>
      <button className="p-3 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition">
        <HiHeart size={20} className="text-gray-500" />
      </button>
      <button className="p-3 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition hidden sm:block">
        <HiShare size={20} className="text-gray-500" />
      </button>
    </div>
  );
};

export default ActionButtons;