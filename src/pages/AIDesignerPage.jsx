import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HiArrowLeft } from "react-icons/hi";

import AIAssistantChat from "../components/ai/AIAssistantChat";
import AIUploadSection from "../components/ai/AIUploadSection";
import AIRecommendations from "../components/ai/AIRecommendations";
import AIPreferencesSidebar from "../components/ai/AIPreferencesSidebar";
import AITrendingThisWeek from "../components/ai/AITrendingThisWeek";

const AIDesignerPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSleeve, setSelectedSleeve] = useState("Any");
  const [selectedNeck, setSelectedNeck] = useState("Any");
  const [selectedOccasion, setSelectedOccasion] = useState("Any");
  const [selectedStyle, setSelectedStyle] = useState("Traditional");
  const [recommendations, setRecommendations] = useState([]);
  const [showRecommendations, setShowRecommendations] = useState(false);

  const trendingDesigns = [
    {
      id: 1,
      title: "Puff Sleeve Design",
      badge: "Popular choice",
      image: "https://images.unsplash.com/photo-1583744946564-b52d01e7f922?w=400&h=300&fit=crop",
    },
    {
      id: 2,
      title: "Backless Pattern",
      badge: "Popular choice",
      image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&h=300&fit=crop",
    },
  ];

  const handleGenerate = () => {
    // Simulate AI generation
    const generatedDesigns = [
      {
        id: 1,
        title: "Elegant Boat Neck",
        description: "Boat neck with 3/4 sleeves",
        occasion: "Formal Events",
        price: "₹950",
        rating: 4.8,
        reviews: 45,
        image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&h=300&fit=crop",
      },
      {
        id: 2,
        title: "Traditional Round Neck",
        description: "Round neck with short sleeves",
        occasion: "Daily Wear",
        price: "₹750",
        rating: 4.6,
        reviews: 38,
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&h=300&fit=crop",
      },
      {
        id: 3,
        title: "Modern Square Neck",
        description: "Square neck with puff sleeves",
        occasion: "Parties",
        price: "₹1,100",
        rating: 4.9,
        reviews: 52,
        image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&h=300&fit=crop",
      },
    ];
    setRecommendations(generatedDesigns);
    setShowRecommendations(true);
  };

  const handleUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        alert(`File selected: ${file.name}`);
      }
    };
    input.click();
  };

  const handleApplyFilters = () => {
    console.log("Applying filters:", {
      sleeve: selectedSleeve,
      neck: selectedNeck,
      occasion: selectedOccasion,
      style: selectedStyle,
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF6FB]">
      {/* ===== HEADER ===== */}
      <div className="sticky top-0 z-40 bg-[#FAF6FB] shadow-sm">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="p-2 hover:bg-gray-100 rounded-full transition"
            >
              <HiArrowLeft size={24} />
            </button>

            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#222]">
                AI Design Assistant
              </h1>
              <p className="text-sm text-[#7C3AED] font-medium">
                Powered by SilaiConnect AI
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
      
          {/* ===== LEFT COLUMN - Chat & Recommendations ===== */}
          <div className="flex-1 min-w-0">
            {/* AI Assistant Chat */}
            <AIAssistantChat
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onGenerate={handleGenerate}
              className="mb-6"
            />

            {/* AI Recommendations */}
            {showRecommendations && recommendations.length > 0 && (
              <AIRecommendations recommendations={recommendations} />
            )}
          </div>

          {/* ===== RIGHT SIDEBAR ===== */}
          <div className="lg:w-80 flex-shrink-0 space-y-6">
            {/* Upload Section - Top of Sidebar */}
            <AIUploadSection onUpload={handleUpload} />

            {/* Design Preferences */}
            <AIPreferencesSidebar
              sleeveType={selectedSleeve}
              setSleeveType={setSelectedSleeve}
              neckDesign={selectedNeck}
              setNeckDesign={setSelectedNeck}
              occasion={selectedOccasion}
              setOccasion={setSelectedOccasion}
              style={selectedStyle}
              setStyle={setSelectedStyle}
              onApplyFilters={handleApplyFilters}
            />

            {/* Trending This Week */}
            <AITrendingThisWeek trendingDesigns={trendingDesigns} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIDesignerPage;