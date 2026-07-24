// // import { HiBell, HiQuestionMarkCircle } from "react-icons/hi";
// // import DeliveryBar from "./DeliveryBar";
// // import NearbyTailors from "./NearbyTailors";
// // import TrendingDesigns from "./TrendingDesigns";
// // import PromoBanner from "./PromoBanner";
// // import StatsCards from "./StatsCards";
// // import QuickActions from "./QuickActions";
// // import ActiveOrders from "./ActiveOrders";
// // import AIPicks from "./AIPicks";

// // export default function DashboardContent() {
// //   return (
// //     <main className=" flex-1 px-4 sm:px-6 lg:px-8 py-5 lg:py-6 overflow-y-auto">
// //       <div className="max-w-7xl mx-auto">
// //         <div className="flex items-start justify-between mb-6">
// //           <div>
// //             <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A1A] leading-tight">
// //               Welcome back, Priya! 👋
// //             </h1>
// //             <p className="text-sm sm:text-base text-[#9CA3AF] mt-1">
// //               Here's what's happening with your orders
// //             </p>
// //           </div>
// //           <div className="hidden lg:flex items-center gap-3 mt-1">
// //             <button className="relative w-10 h-10 rounded-full flex items-center justify-center hover:bg-purple-50 transition border border-[#F0E8F8]">
// //               <HiBell size={20} className="text-[#374151]" />
// //               <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-red-500" />
// //             </button>
// //             <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-purple-50 transition border border-[#F0E8F8]">
// //               <HiQuestionMarkCircle size={20} className="text-[#374151]" />
// //             </button>
// //           </div>
// //         </div>

// //         <DeliveryBar />
// //         <NearbyTailors />
// //         <TrendingDesigns />
// //         <PromoBanner />
// //         <StatsCards />
// //         <QuickActions />
// //         <ActiveOrders />
// //         <AIPicks />
// //       </div>
// //     </main>
// //   );
// // }



// import { HiBell, HiQuestionMarkCircle } from "react-icons/hi";
// import DeliveryBar from "./DeliveryBar";
// import NearbyTailors from "./NearbyTailors";
// import TrendingDesigns from "./TrendingDesigns";
// import PromoBanner from "./PromoBanner";
// import StatsCards from "./StatsCards";
// import QuickActions from "./QuickActions";
// import ActiveOrders from "./ActiveOrders";
// import AIPicks from "./AIPicks";

// export default function DashboardContent() {
//   return (
//     <main className="flex-1 h-screen overflow-y-auto bg-[#FAF6FB]">
//       <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">

//         {/* Header */}
//         <div className="flex items-start justify-between mb-8">
//           <div>
//             <h1 className="text-4xl font-bold text-[#1A1A1A]">
//               Welcome back, Priya! 👋
//             </h1>

//             <p className="text-[#9CA3AF] text-base mt-2">
//               Here's what's happening with your orders
//             </p>
//           </div>

//           <div className="flex items-center gap-3">
//             <button className="relative w-11 h-11 rounded-full bg-white border border-[#ECE7F4] flex items-center justify-center hover:bg-purple-50 transition">
//               <HiBell className="text-[#374151]" size={20} />

//               <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-red-500"></span>
//             </button>

//             <button className="w-11 h-11 rounded-full bg-white border border-[#ECE7F4] flex items-center justify-center hover:bg-purple-50 transition">
//               <HiQuestionMarkCircle
//                 className="text-[#374151]"
//                 size={20}
//               />
//             </button>
//           </div>
//         </div>

//         {/* Sections */}

//         <div className="space-y-8">
//           <DeliveryBar />

//           <NearbyTailors />

//           <TrendingDesigns />

//           <PromoBanner />

//           <StatsCards />

//           <QuickActions />

//           <ActiveOrders />

//           <AIPicks />
//         </div>

//       </div>
//     </main>
//   );
// }



import { useState } from "react";
import { HiBell, HiQuestionMarkCircle } from "react-icons/hi";
import DeliveryBar from "./DeliveryBar";
import NearbyTailors from "./NearbyTailors";
import TrendingDesigns from "./TrendingDesigns";
import PromoBanner from "./PromoBanner";
import StatsCards from "./StatsCards";
import QuickActions from "./QuickActions";
import ActiveOrders from "./ActiveOrders";
import AIPicks from "./AIPicks";

export default function DashboardContent() {
  const [showPromo, setShowPromo] = useState(true);

  return (
    <main className="flex-1 h-screen overflow-y-auto bg-[#FAF6FB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-[#1A1A1A]">
              Welcome back, Priya! 👋
            </h1>
            <p className="text-[#9CA3AF] text-base mt-2">
              Here's what's happening with your orders
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative w-11 h-11 rounded-full bg-white border border-[#ECE7F4] flex items-center justify-center hover:bg-purple-50 transition">
              <HiBell className="text-[#374151]" size={20} />
              <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-red-500" />
            </button>
            <button className="w-11 h-11 rounded-full bg-white border border-[#ECE7F4] flex items-center justify-center hover:bg-purple-50 transition">
              <HiQuestionMarkCircle className="text-[#374151]" size={20} />
            </button>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-8">
          <DeliveryBar />
          <NearbyTailors />
          <TrendingDesigns />
          
          {/* Promo Banner - Conditionally Rendered */}
          {showPromo && (
            <PromoBanner onClose={() => setShowPromo(false)} />
          )}
          
          <StatsCards />
          <QuickActions />
          <ActiveOrders />
          <AIPicks />
        </div>
      </div>
    </main>
  );
}