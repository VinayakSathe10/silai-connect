// import { HiStar, HiCheckCircle } from "react-icons/hi";

// const ReviewsSection = ({ reviews, showAll, onToggle, rating, totalReviews }) => {
//   // Ensure reviews is an array
//   const safeReviews = Array.isArray(reviews) ? reviews : [];
//   const displayedReviews = showAll ? safeReviews : safeReviews.slice(0, 2);

//   return (
//     <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
//       <div className="flex items-center justify-between mb-4">
//         <h3 className="font-semibold text-[#222] text-lg">Reviews</h3>
//         <div className="flex items-center gap-2">
//           <HiStar className="text-yellow-400" size={18} />
//           <span className="font-semibold">{rating || 0}</span>
//           <span className="text-gray-500 text-sm">({totalReviews || safeReviews.length} reviews)</span>
//         </div>
//       </div>

//       {safeReviews.length > 0 ? (
//         <>
//           <div className="space-y-4">
//             {displayedReviews.map((review) => (
//               <div key={review.id} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
//                 <div className="flex items-center gap-2 mb-1">
//                   <span className="font-semibold text-[#222]">{review.name || 'Anonymous'}</span>
//                   {review.verified && (
//                     <span className="flex items-center gap-1 text-xs text-green-600">
//                       <HiCheckCircle size={14} /> Verified
//                     </span>
//                   )}
//                 </div>
//                 <p className="text-gray-600 text-sm">{review.comment || ''}</p>
//                 <span className="text-xs text-gray-400">{review.date || ''}</span>
//               </div>
//             ))}
//           </div>

//           {safeReviews.length > 2 && (
//             <button
//               onClick={onToggle}
//               className="mt-4 text-sm font-semibold text-[#7C3AED] hover:text-[#6D28D9] transition"
//             >
//               {showAll ? 'Show less' : `See all ${safeReviews.length} reviews`}
//             </button>
//           )}
//         </>
//       ) : (
//         <p className="text-gray-500 text-center py-4">No reviews yet</p>
//       )}
//     </div>
//   );
// };

// export default ReviewsSection;




import { HiStar, HiCheckCircle } from "react-icons/hi";

const ReviewsSection = ({ reviews, showAll, onToggle, rating, totalReviews }) => {
  // Ensure reviews is an array
  const safeReviews = Array.isArray(reviews) ? reviews : [];
  const displayedReviews = showAll ? safeReviews : safeReviews.slice(0, 2);

  // Function to render stars
  const renderStars = (count) => {
    return Array(5).fill(0).map((_, index) => (
      <HiStar 
        key={index} 
        className={index < Math.floor(count) ? "text-yellow-400" : "text-gray-300"} 
        size={20}
      />
    ));
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
      {/* Reviews Header */}
      <h3 className="font-semibold text-[#222] text-lg mb-4">Reviews</h3>

      {safeReviews.length > 0 ? (
        <>
          {/* Review List */}
          <div className="space-y-4 mb-4">
            {displayedReviews.map((review) => (
              <div key={review.id} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-[#222]">{review.name || 'Anonymous'}</span>
                  {review.verified && (
                    <span className="flex items-center gap-1 text-xs text-green-600">
                      <HiCheckCircle size={14} /> Verified
                    </span>
                  )}
                </div>
                <p className="text-gray-600 text-sm">{review.comment || ''}</p>
                <span className="text-xs text-gray-400">{review.date || ''}</span>
              </div>
            ))}
          </div>

          {/* Rating Summary */}
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <HiStar className="text-yellow-400" size={20} />
              <span className="font-bold text-2xl text-[#222]">{rating || 0}</span>
              <span className="text-gray-500 text-sm">/ 5</span>
            </div>
            <div className="flex items-center gap-1">
              {renderStars(rating || 0)}
            </div>
          </div>

          {/* See All Reviews Button */}
          {safeReviews.length > 2 && (
            <button
              onClick={onToggle}
              className="mt-3 text-sm font-semibold text-[#7C3AED] hover:text-[#6D28D9] transition"
            >
              {showAll ? 'Show less' : `See all ${safeReviews.length} reviews`}
            </button>
          )}
        </>
      ) : (
        <p className="text-gray-500 text-center py-4">No reviews yet</p>
      )}
    </div>
  );
};

export default ReviewsSection;