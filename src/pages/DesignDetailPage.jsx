// import { useState, useEffect } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { HiArrowLeft, HiShare, HiHeart } from "react-icons/hi";

// import DesignGallery from "../components/design-detail/DesignGallery";
// import DesignHeader from "../components/design-detail/DesignHeader";
// import DesignInfo from "../components/design-detail/DesignInfo";
// import CustomizationOptions from "../components/design-detail/CustomizationOptions";
// import TailorMatching from "../components/design-detail/TailorMatching";
// import TailorCard from "../components/design-detail/TailorCard";
// import ReviewsSection from "../components/design-detail/ReviewsSection";
// import OrderSummary from "../components/design-detail/OrderSummary";
// import ActionButtons from "../components/design-detail/ActionButtons";
// import { getDesignById } from "../data/designData";

// const DesignDetailPage = () => {
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const [design, setDesign] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [selectedNeck, setSelectedNeck] = useState("");
//   const [selectedSleeve, setSelectedSleeve] = useState("");
//   const [selectedFabric, setSelectedFabric] = useState("");
//   const [selectedTailor, setSelectedTailor] = useState(null);
//   const [showAllReviews, setShowAllReviews] = useState(false);

//   useEffect(() => {
//     const designData = getDesignById(id);
//     if (designData) {
//       setDesign(designData);
//       setSelectedNeck(designData.specifications?.neck || "");
//       setSelectedSleeve(designData.specifications?.sleeve || "");
//       setSelectedFabric(designData.specifications?.fabric || "");
//       setSelectedTailor(designData.tailors?.[0] || null);
//     }
//     setLoading(false);
//   }, [id]);

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-[#FAF6FB] flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-12 h-12 border-4 border-[#7C3AED] border-t-transparent rounded-full animate-spin mx-auto"></div>
//           <p className="mt-4 text-gray-500">Loading design details...</p>
//         </div>
//       </div>
//     );
//   }

//   if (!design) {
//     return (
//       <div className="min-h-screen bg-[#FAF6FB] flex items-center justify-center">
//         <div className="text-center">
//           <h2 className="text-2xl font-bold text-[#222]">Design not found</h2>
//           <p className="text-gray-500 mt-2">The design you're looking for doesn't exist.</p>
//           <button
//             onClick={() => navigate(-1)}
//             className="mt-4 px-6 py-2 bg-[#7C3AED] text-white rounded-full font-medium hover:bg-[#6D28D9] transition"
//           >
//             Go Back
//           </button>
//         </div>
//       </div>
//     );
//   }

//   const neckOptions = ["Boat Neck", "Round Neck", "Square Neck", "V Neck", "Halter Neck"];
//   const sleeveOptions = ["3/4 Sleeve", "Short Sleeve", "Sleeveless", "Full Sleeve", "Puff Sleeve"];
//   const fabricOptions = [
//     { name: "Silk", price: 0, included: true },
//     { name: "Georgette", price: 50, included: false },
//     { name: "Brocade", price: 100, included: false },
//     { name: "Velvet", price: 150, included: false },
//     { name: "Cotton", price: 0, included: true }
//   ];

//   const handleOrderNow = () => {
//     alert(`Order placed for ${design.title}!`);
//   };

//   const handleTailorSelect = (tailor) => {
//     setSelectedTailor(tailor);
//   };

//   return (
//     <div className="min-h-screen bg-[#FAF6FB]">
//       {/* Sticky Header */}
//       <div className="sticky top-0 z-50 bg-[#FAF6FB] shadow-sm">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-4 min-w-0">
//               <button
//                 onClick={() => navigate(-1)}
//                 className="p-2 hover:bg-gray-100 rounded-full transition flex-shrink-0"
//               >
//                 <HiArrowLeft size={24} />
//               </button>
//               <h1 className="text-lg sm:text-xl font-semibold text-[#222] truncate">
//                 {design.title}
//               </h1>
//             </div>
//             <div className="flex items-center gap-2 flex-shrink-0">
//               <button className="p-2 hover:bg-gray-100 rounded-full transition">
//                 <HiHeart size={22} className="text-gray-500" />
//               </button>
//               <button className="p-2 hover:bg-gray-100 rounded-full transition hidden sm:block">
//                 <HiShare size={22} className="text-gray-500" />
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Main Content - Scrollable */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
//         <div className="flex flex-col lg:flex-row gap-8">
//           {/* Left Column - Design Details */}
//           <div className="flex-1 min-w-0">
//             {/* Gallery */}
//             <DesignGallery images={design.images || []} title={design.title} />

//             {/* Header Info */}
//             <DesignHeader 
//               title={design.title}
//               category={design.category}
//               rating={design.rating}
//               reviews={design.reviews?.length || 0}
//               designer={design.designer}
//               description={design.description}
//             />

//             {/* Customization Options */}
//             <CustomizationOptions 
//               neckOptions={neckOptions}
//               selectedNeck={selectedNeck}
//               setSelectedNeck={setSelectedNeck}
//               sleeveOptions={sleeveOptions}
//               selectedSleeve={selectedSleeve}
//               setSelectedSleeve={setSelectedSleeve}
//               fabricOptions={fabricOptions}
//               selectedFabric={selectedFabric}
//               setSelectedFabric={setSelectedFabric}
//             />

//             {/* What's Included */}
//             <DesignInfo includes={design.includes || []} />

//             {/* Tailor Matching */}
//             <TailorMatching />

//             {/* Tailor Cards */}
//             <div className="space-y-4 mb-6">
//               {(design.tailors || []).map((tailor) => (
//                 <TailorCard 
//                   key={tailor.id}
//                   tailor={tailor}
//                   isSelected={selectedTailor?.id === tailor.id}
//                   onSelect={() => handleTailorSelect(tailor)}
//                 />
//               ))}
//             </div>

//             {/* Reviews Section - Fixed */}
//             <ReviewsSection 
//   reviews={design.reviewList || []}  // Changed from 'design.reviews' to 'design.reviewList'
//   showAll={showAllReviews}
//   onToggle={() => setShowAllReviews(!showAllReviews)}
//   rating={design.rating || 0}
//   totalReviews={design.reviewCount || 0}  // Changed from 'design.reviews?.length' to 'design.reviewCount'
// />
//           </div>

//           {/* Right Column - Order Summary (Sticky) */}
//           <div className="lg:w-96 flex-shrink-0">
//             <div className="sticky top-24 space-y-4">
//               <OrderSummary 
//                 price={design.price || 0}
//                 porterFee={49}
//                 deliveryFee={99}
//                 selectedTailor={selectedTailor}
//                 specifications={design.specifications || {}}
//                 onOrderNow={handleOrderNow}
//               />
//               <ActionButtons 
//                 onOrderNow={handleOrderNow}
//                 price={design.price || 0}
//                 porterFee={49}
//                 deliveryFee={99}
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DesignDetailPage;


import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { HiArrowLeft, HiShare, HiHeart } from "react-icons/hi";
import DesignGallery from "../components/design-detail/DesignGallery";
import DesignHeader from "../components/design-detail/DesignHeader";
import DesignInfo from "../components/design-detail/DesignInfo";
import CustomizationOptions from "../components/design-detail/CustomizationOptions";
import TailorMatching from "../components/design-detail/TailorMatching";
import TailorCard from "../components/design-detail/TailorCard";
import ReviewsSection from "../components/design-detail/ReviewsSection";
import OrderSummary from "../components/design-detail/OrderSummary";
import AvailabilityNote from "../components/design-detail/AvailabilityNote";
import { getDesignById } from "../data/designData";

const DesignDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [design, setDesign] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedNeck, setSelectedNeck] = useState("");
  const [selectedSleeve, setSelectedSleeve] = useState("");
  const [selectedFabric, setSelectedFabric] = useState("");
  const [selectedTailor, setSelectedTailor] = useState(null);
  const [showAllReviews, setShowAllReviews] = useState(false);

  useEffect(() => {
    const data = getDesignById(id);
    if (data) {
      setDesign(data);
      setSelectedNeck(data.specifications?.neck || "");
      setSelectedSleeve(data.specifications?.sleeve || "");
      setSelectedFabric(data.specifications?.fabric || "");
      setSelectedTailor(data.tailors?.[0] || null);
    }
    setLoading(false);
  }, [id]);

  if (loading) return (
    <div className="min-h-screen bg-[#FAF6FB] flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-[#7C3AED] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="mt-4 text-gray-500">Loading design details...</p>
      </div>
    </div>
  );

  if (!design) return (
    <div className="min-h-screen bg-[#FAF6FB] flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-[#222]">Design not found</h2>
        <p className="text-gray-500 mt-2">The design you're looking for doesn't exist.</p>
        <button onClick={() => navigate(-1)} className="mt-4 px-6 py-2 bg-[#7C3AED] text-white rounded-full font-medium hover:bg-[#6D28D9] transition">Go Back</button>
      </div>
    </div>
  );

  const options = {
    neck: ["Boat Neck", "Round Neck", "Square Neck", "V Neck", "Halter Neck"],
    sleeve: ["3/4 Sleeve", "Short Sleeve", "Sleeveless", "Full Sleeve", "Puff Sleeve"],
    fabric: [
      { name: "Silk", price: 0, included: true },
      { name: "Georgette", price: 50, included: false },
      { name: "Brocade", price: 100, included: false },
      { name: "Velvet", price: 150, included: false },
      { name: "Cotton", price: 0, included: true }
    ]
  };

  const handleOrderNow = () => alert(`Order placed for ${design.title}!`);

  return (
    <div className="min-h-screen bg-[#FAF6FB]">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-[#FAF6FB] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 min-w-0">
              <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition flex-shrink-0">
                <HiArrowLeft size={24} />
              </button>
              <h1 className="text-lg sm:text-xl font-semibold text-[#222] truncate">{design.title}</h1>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-100 rounded-full transition"><HiHeart size={22} className="text-gray-500" /></button>
              <button className="p-2 hover:bg-gray-100 rounded-full transition hidden sm:block"><HiShare size={22} className="text-gray-500" /></button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Column */}
          <div className="flex-1 min-w-0">
            <DesignGallery images={design.images || []} title={design.title} />
            <DesignHeader {...design} reviews={design.reviewCount || 0} />
            <CustomizationOptions 
              neckOptions={options.neck} selectedNeck={selectedNeck} setSelectedNeck={setSelectedNeck}
              sleeveOptions={options.sleeve} selectedSleeve={selectedSleeve} setSelectedSleeve={setSelectedSleeve}
              fabricOptions={options.fabric} selectedFabric={selectedFabric} setSelectedFabric={setSelectedFabric}
            />
            <TailorMatching />
            <div className="space-y-4 mb-6">
              {(design.tailors || []).map((tailor, i) => (
                <TailorCard key={tailor.id} tailor={tailor} index={i} 
                  isSelected={selectedTailor?.id === tailor.id} onSelect={() => setSelectedTailor(tailor)} />
              ))}
            </div>
            <ReviewsSection reviews={design.reviewList || []} showAll={showAllReviews} 
              onToggle={() => setShowAllReviews(!showAllReviews)} rating={design.rating || 0} 
              totalReviews={design.reviewCount || 0} />
          </div>

          {/* Right Column */}
          <div className="lg:w-96 flex-shrink-0 relative">
            {/* Sticky Section */}
            <div className="sticky top-24 space-y-4">
              <OrderSummary 
                price={design.price || 0} 
                porterFee={49} 
                deliveryFee={99} 
                selectedTailor={selectedTailor} 
                specifications={design.specifications || {}} 
                onOrderNow={handleOrderNow} 
              />
            </div>

            {/* What's Included - Overlapping from the right */}
            <div className="relative mt-2 lg:-mt-6 lg:ml-[-24px] lg:mr-[-24px]">
              <div className="shadow-lg">
                <DesignInfo includes={design.includes || []} />
              </div>
            </div>

            {/* Availability Note */}
            <div className="mt-4">
              <AvailabilityNote />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignDetailPage;