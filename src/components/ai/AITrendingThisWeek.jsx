const AITrendingThisWeek = ({ trendingDesigns, className = "" }) => {
    return (
      <div className={`bg-white rounded-2xl p-6 shadow-sm border border-gray-100 ${className}`}>
        <h3 className="font-bold text-[#222] text-lg mb-4">Trending This Week</h3>
        <div className="space-y-3">
          {trendingDesigns.map((design) => (
            <div
              key={design.id}
              className="flex items-center gap-3 p-3 bg-[#FAF6FB] rounded-xl hover:bg-[#F3E8FF] transition cursor-pointer"
            >
              <img
                src={design.image}
                alt={design.title}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div>
                <p className="font-semibold text-[#222] text-sm">{design.title}</p>
                <span className="text-xs text-[#7C3AED] bg-[#F3E8FF] px-2 py-0.5 rounded-full">
                  {design.badge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  export default AITrendingThisWeek;