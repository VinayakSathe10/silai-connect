// const DesignInfo = ({ includes }) => {
//   return (
//     <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 relative z-10">
//       <h3 className="font-semibold text-[#222] text-base mb-2">What's Included</h3>
//       <ul className="space-y-2">
//         {includes.map((item, index) => (
//           <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
//             <span className="text-green-500 text-base flex-shrink-0">✅</span>
//             <span>{item}</span>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default DesignInfo;

// const DesignInfo = ({ includes }) => {
//   return (
//     <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 relative z-10">
//       <h3 className="font-semibold text-[#222] text-sm mb-2.5">What's Included</h3>
//       <ul className="space-y-2">
//         {includes.map((item, index) => (
//           <li key={index} className="flex items-start gap-2.5 text-sm text-gray-700">
//             <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-green-500 text-white text-xs flex-shrink-0 mt-0.5">
//               ✓
//             </span>
//             <span>{item}</span>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default DesignInfo;




const DesignInfo = ({ includes }) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/40 relative z-10">
      <h3 className="font-semibold text-[#222] text-sm mb-2.5">What's Included</h3>
      <ul className="space-y-2">
        {includes.map((item, index) => (
          <li key={index} className="flex items-start gap-2.5 text-sm text-gray-700">
            <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-green-500/90 text-white text-xs flex-shrink-0 mt-0.5">
              ✓
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DesignInfo;