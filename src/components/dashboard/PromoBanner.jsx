// import { useNavigate } from "react-router-dom";
// import { HiX } from "react-icons/hi";

// const PromoBanner = ({ onClose }) => {
//   const navigate = useNavigate();

//   const handleShopNow = () => {
//     navigate("/trending-designs");
//   };

//   return (
//     <div className="relative bg-gradient-to-r from-purple-600 via-purple-700 to-purple-800 rounded-2xl p-5 mb-6 overflow-hidden animate-gradient">
//       {/* Animated Background */}
//       <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-purple-500/20 animate-pulse" />
      
//       {/* Decorative Circles */}
//       <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-12 -mt-12" />
//       <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-8 -mb-8" />
//       <div className="absolute top-1/2 right-16 w-20 h-20 bg-white/10 rounded-full -translate-y-1/2" />
//       <div className="absolute top-1/4 left-1/4 w-12 h-12 bg-white/5 rounded-full" />
      
//       {/* Close Button */}
//       <button
//         onClick={onClose}
//         className="absolute top-3 right-3 text-white/70 hover:text-white transition z-10"
//       >
//         <HiX size={20} />
//       </button>

//       {/* Content */}
//       <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
//         <div className="flex-1">
//           <h3 className="text-white font-bold text-xl sm:text-2xl">
//             20% off this weekend! 
//           </h3>
//           <p className="text-white/80 text-sm sm:text-base mt-1">
//             Use code <span className="font-semibold text-white bg-white/20 px-2 py-0.5 rounded">WEEKEND20</span> • Expires Sunday
//           </p>
//         </div>
//         <button
//           onClick={handleShopNow}
//           className="bg-white text-purple-700 px-6 py-2.5 rounded-full font-semibold hover:bg-gray-50 transition shadow-lg hover:shadow-xl whitespace-nowrap text-sm sm:text-base flex items-center gap-2 group"
//         >
//           Shop Now 
//           <span className="group-hover:translate-x-1 transition-transform">→</span>
//         </button>
//       </div>
//     </div>
//   );
// };

// export default PromoBanner;



import { useNavigate } from "react-router-dom";
import { HiX } from "react-icons/hi";

const PromoBanner = ({ onClose }) => {
  const navigate = useNavigate();

  const handleShopNow = () => {
    navigate("/trending-designs");
  };

  return (
    <div className="relative bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] rounded-2xl px-6 py-4 mb-6 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-56 h-56 bg-white/10 rounded-full -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full -ml-16 -mb-16" />
      <div className="absolute top-1/2 right-28 w-16 h-16 bg-white/5 rounded-full -translate-y-1/2" />
      
      {/* Large Gift Box Emoji as Decoration */}
      <div className="absolute bottom-0 right-20 text-8xl opacity-10 select-none">🎁</div>

      {/* Close Button - Top Right */}
      <button
        onClick={onClose}
        className="absolute top-3 right-3 text-white/40 hover:text-white transition z-10"
      >
        <HiX size={18} />
      </button>

      {/* Content */}
      <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl sm:text-3xl">🎁</span>
          <div>
            <h3 className="text-white font-bold text-xl sm:text-2xl leading-tight">
              20% off this weekend!
            </h3>
            <p className="text-white/80 text-sm sm:text-base mt-0.5">
              Use code <span className="font-bold text-white">WEEKEND20</span> • Expires Sunday
            </p>
          </div>
        </div>
        <button
          onClick={handleShopNow}
          className="bg-white text-[#7C3AED] px-5 py-2.5 rounded-full font-semibold hover:bg-gray-50 transition shadow-md hover:shadow-lg whitespace-nowrap text-sm flex items-center gap-1 group flex-shrink-0"
        >
          Shop Now 
          
        </button>
      </div>
    </div>
  );
};

export default PromoBanner;