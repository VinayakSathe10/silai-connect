// import { HiCheck } from "react-icons/hi";

// const OrderSummary = ({ 
//   price, 
//   porterFee, 
//   deliveryFee, 
//   selectedTailor, 
//   specifications,
//   onOrderNow 
// }) => {
//   const total = price + porterFee + deliveryFee;

//   return (
//     <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
//       <h3 className="font-semibold text-[#222] text-lg mb-4">Order Summary</h3>
      
//       <div className="space-y-2 mb-4">
//         <div className="flex justify-between text-sm">
//           <span className="text-gray-600">Base Price</span>
//           <span className="font-semibold">₹{price}</span>
//         </div>
//         <div className="flex justify-between text-sm">
//           <span className="text-gray-600">Porter fee</span>
//           <span className="font-semibold">₹{porterFee}</span>
//         </div>
//         <div className="flex justify-between text-sm">
//           <span className="text-gray-600">Express Delivery</span>
//           <span className="font-semibold">+₹{deliveryFee}</span>
//         </div>
//         <div className="border-t border-gray-100 pt-2 mt-2">
//           <div className="flex justify-between font-bold">
//             <span>Total</span>
//             <span className="text-[#7C3AED]">₹{total}</span>
//           </div>
//           <p className="text-xs text-gray-400 mt-1">Incl. GST • Powered by Razorpay</p>
//         </div>
//       </div>

//       {/* Tailor Info */}
//       {selectedTailor && (
//         <div className="bg-[#F3E8FF] rounded-xl p-4 mb-4">
//           <div className="flex items-center justify-between">
//             <span className="font-semibold text-[#222]">{selectedTailor.name}</span>
//             <span className="text-sm text-gray-600">{selectedTailor.deliveryTime}</span>
//           </div>
//           <span className="text-xs text-[#7C3AED]">Score: 92/100</span>
//           <div className="grid grid-cols-2 gap-2 mt-2">
//             <div>
//               <span className="text-xs text-gray-500">Neck</span>
//               <p className="text-sm font-medium">{specifications?.neck || "—"}</p>
//             </div>
//             <div>
//               <span className="text-xs text-gray-500">Sleeve</span>
//               <p className="text-sm font-medium">{specifications?.sleeve || "—"}</p>
//             </div>
//             <div className="col-span-2">
//               <span className="text-xs text-gray-500">Fabric</span>
//               <p className="text-sm font-medium">{specifications?.fabric || "—"}</p>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Refund Policy */}
//       <div className="mb-4">
//         <h4 className="font-semibold text-sm text-[#222] mb-2">Refund Policy</h4>
//         <div className="space-y-1">
//           <div className="flex justify-between text-sm">
//             <span className="text-gray-600">Before fabric pickup</span>
//             <span className="text-green-600 font-medium">100% refund</span>
//           </div>
//           <div className="flex justify-between text-sm">
//             <span className="text-gray-600">After pickup, before stitching</span>
//             <span className="text-yellow-600 font-medium">50% refund</span>
//           </div>
//           <div className="flex justify-between text-sm">
//             <span className="text-gray-600">Once stitching starts</span>
//             <span className="text-red-500 font-medium">No refund</span>
//           </div>
//         </div>
//       </div>

//       {/* Features */}
//       <div className="grid grid-cols-3 gap-2">
//         <div className="text-center p-2 bg-[#FAF6FB] rounded-lg">
//           <span className="text-xs text-gray-500">Secure Pay</span>
//           <p className="text-xs font-semibold">Razorpay</p>
//         </div>
//         <div className="text-center p-2 bg-[#FAF6FB] rounded-lg">
//           <span className="text-xs text-gray-500">Expert Tailor</span>
//           <p className="text-xs font-semibold">Verified</p>
//         </div>
//         <div className="text-center p-2 bg-[#FAF6FB] rounded-lg">
//           <span className="text-xs text-gray-500">Door Pickup</span>
//           <p className="text-xs font-semibold">& Delivery</p>
//         </div>
//       </div>

//       <button
//         onClick={onOrderNow}
//         className="w-full mt-4 py-3 bg-[#7C3AED] text-white rounded-full font-semibold hover:bg-[#6D28D9] transition shadow-md"
//       >
//         Order Now ₹{total}
//       </button>
//     </div>
//   );
// };

// export default OrderSummary;



// const OrderSummary = ({ 
//   price, 
//   porterFee, 
//   deliveryFee, 
//   selectedTailor, 
//   specifications,
//   onOrderNow 
// }) => {
//   const total = price + porterFee + deliveryFee;

//   return (
//     <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
//       <h3 className="font-semibold text-[#222] text-base mb-3">Order Summary</h3>
      
//       {/* Price Items - Compact */}
//       <div className="space-y-1.5">
//         <div className="flex justify-between text-sm">
//           <span className="text-gray-600">Base Price</span>
//           <span className="font-semibold">₹{price}</span>
//         </div>
//         <div className="flex justify-between text-sm">
//           <span className="text-gray-600">Porter fee</span>
//           <span className="font-semibold">₹{porterFee}</span>
//         </div>
//         <div className="flex justify-between text-sm">
//           <div>
//             <span className="text-gray-600">Express Delivery</span>
//             <span className="text-xs text-gray-400 block">2–3 days</span>
//           </div>
//           <span className="font-semibold">+₹{deliveryFee}</span>
//         </div>
//       </div>
      
//       {/* Total - Compact */}
//       <div className="flex justify-between items-center py-2 mt-1 border-t border-gray-100">
//         <span className="font-bold text-[#222]">Total</span>
//         <span className="font-bold text-[#7C3AED] text-xl">₹{total}</span>
//       </div>
//       <p className="text-xs text-gray-400 text-right -mt-1">Incl. GST • Powered by Razorpay</p>

//       {/* Tailor Info - Compact */}
//       {selectedTailor && (
//         <div className="mt-3 pt-3 border-t border-gray-100">
//           <div className="flex items-center justify-between">
//             <span className="font-semibold text-sm text-[#222]">{selectedTailor.name}</span>
//             <span className="text-xs text-gray-600">{selectedTailor.deliveryTime}</span>
//           </div>
//           <span className="text-xs text-[#7C3AED]">Score: 92/100</span>
          
//           <div className="grid grid-cols-3 gap-1 mt-2">
//             <div>
//               <span className="text-xs text-gray-500 block">Neck</span>
//               <span className="text-xs font-medium text-[#222]">{specifications?.neck || "—"}</span>
//             </div>
//             <div>
//               <span className="text-xs text-gray-500 block">Sleeve</span>
//               <span className="text-xs font-medium text-[#222]">{specifications?.sleeve || "—"}</span>
//             </div>
//             <div>
//               <span className="text-xs text-gray-500 block">Fabric</span>
//               <span className="text-xs font-medium text-[#222]">{specifications?.fabric || "—"}</span>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Order Now Button - Compact */}
//       <button
//         onClick={onOrderNow}
//         className="w-full mt-3 py-2.5 bg-[#7C3AED] text-white rounded-full font-semibold hover:bg-[#6D28D9] transition shadow-md text-sm"
//       >
//         Order Now • ₹{total}
//       </button>

//       {/* Refund Policy - Compact */}
//       <div className="mt-3 pt-3 border-t border-gray-100">
//         <h4 className="font-semibold text-xs text-[#222] mb-1.5">Refund Policy</h4>
//         <div className="space-y-1 text-xs">
//           <div className="flex justify-between">
//             <span className="text-gray-600">Before fabric pickup</span>
//             <span className="text-green-600 font-medium">100%</span>
//           </div>
//           <div className="flex justify-between">
//             <span className="text-gray-600">After pickup, before stitching</span>
//             <span className="text-yellow-600 font-medium">50%</span>
//           </div>
//           <div className="flex justify-between">
//             <span className="text-gray-600">Once stitching starts</span>
//             <span className="text-red-500 font-medium">No refund</span>
//           </div>
//         </div>
//       </div>

//       {/* Features - Compact */}
//       <div className="grid grid-cols-3 gap-1 mt-3 pt-3 border-t border-gray-100">
//         <div className="text-center">
//           <span className="text-[10px] text-gray-500 block">Secure Pay</span>
//           <p className="text-[10px] font-semibold text-[#222]">Razorpay</p>
//         </div>
//         <div className="text-center">
//           <span className="text-[10px] text-gray-500 block">Expert Tailor</span>
//           <p className="text-[10px] font-semibold text-[#222]">Verified</p>
//         </div>
//         <div className="text-center">
//           <span className="text-[10px] text-gray-500 block">Door Pickup</span>
//           <p className="text-[10px] font-semibold text-[#222]">& Delivery</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OrderSummary;


const OrderSummary = ({ 
  price, 
  porterFee, 
  deliveryFee, 
  selectedTailor, 
  specifications,
  onOrderNow 
}) => {
  const velvetAddon = 150; // Velvet complexity add-on
  const total = price + velvetAddon + porterFee + deliveryFee;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <h3 className="font-semibold text-[#222] text-base mb-3">Order Summary</h3>
      
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-gray-600 text-sm">Base Price</span>
          <span className="font-semibold text-sm">₹{price}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600 text-sm">Velvet complexity add-on</span>
          <span className="font-semibold text-sm">₹{velvetAddon}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600 text-sm">Porter fee</span>
          <span className="font-semibold text-sm">₹{porterFee}</span>
        </div>
        <div className="flex justify-between items-center">
          <div>
            <span className="text-gray-600 text-sm">Express Delivery</span>
            <span className="text-xs text-gray-400 block">2–3 days</span>
          </div>
          <span className="font-semibold text-sm">+₹{deliveryFee}</span>
        </div>
      </div>
      
      <div className="flex justify-between items-center py-2 mt-2 border-t border-gray-100">
        <span className="font-bold text-[#222]">Total</span>
        <span className="font-bold text-[#7C3AED] text-xl">₹{total}</span>
      </div>
      <p className="text-xs text-gray-400 text-right -mt-0.5">Incl. GST • Powered by Razorpay</p>

      {selectedTailor && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-sm text-[#222]">{selectedTailor.name}</span>
            <span className="text-xs text-gray-600">{selectedTailor.deliveryTime}</span>
          </div>
          <span className="text-xs text-[#7C3AED]">Score: 92/100</span>
          
          <div className="grid grid-cols-3 gap-2 mt-2">
            <div>
              <span className="text-xs text-gray-500 block">Neck</span>
              <span className="text-xs font-medium text-[#222]">{specifications?.neck || "—"}</span>
            </div>
            <div>
              <span className="text-xs text-gray-500 block">Sleeve</span>
              <span className="text-xs font-medium text-[#222]">{specifications?.sleeve || "—"}</span>
            </div>
            <div>
              <span className="text-xs text-gray-500 block">Fabric</span>
              <span className="text-xs font-medium text-[#222]">Velvet</span>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={onOrderNow}
        className="w-full mt-3 py-2.5 bg-[#7C3AED] text-white rounded-full font-semibold hover:bg-[#6D28D9] transition shadow-md text-sm"
      >
        Order Now • ₹{total}
      </button>

      <div className="mt-3 pt-3 border-t border-gray-100">
        <h4 className="font-semibold text-xs text-[#222] mb-1.5">Refund Policy</h4>
        <div className="space-y-1 text-xs">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Before fabric pickup</span>
            <span className="text-green-600 font-medium">100% refund</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">After pickup, before stitching</span>
            <span className="text-yellow-600 font-medium">50% refund</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Once stitching starts</span>
            <span className="text-red-500 font-medium">No refund</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-gray-100">
        <div className="text-center">
          <span className="text-[10px] text-gray-500 block">Secure Pay</span>
          <p className="text-[10px] font-semibold text-[#222]">Razorpay</p>
        </div>
        <div className="text-center">
          <span className="text-[10px] text-gray-500 block">Expert Tailor</span>
          <p className="text-[10px] font-semibold text-[#222]">Verified</p>
        </div>
        <div className="text-center">
          <span className="text-[10px] text-gray-500 block">Door Pickup</span>
          <p className="text-[10px] font-semibold text-[#222]">& Delivery</p>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;