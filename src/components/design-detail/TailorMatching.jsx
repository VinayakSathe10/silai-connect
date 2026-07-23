const TailorMatching = () => {
    const factors = [
      { name: "Design Specialty Match", value: 35, color: "#7C3AED" },
      { name: "Customer Rating", value: 25, color: "#8B5CF6" },
      { name: "Distance from Hub", value: 20, color: "#A78BFA" },
      { name: "Availability", value: 15, color: "#C4B5FD" },
      { name: "Completion Rate", value: 5, color: "#DDD6FE" }
    ];
  
    return (
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
        <h3 className="font-semibold text-[#222] text-lg mb-4">AI Tailor Matching</h3>
        <p className="text-sm text-gray-500 mb-4">Ranked by 5-factor algorithm</p>
        
        <div className="space-y-3">
          {factors.map((factor) => (
            <div key={factor.name}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">{factor.name}</span>
                <span className="font-semibold text-[#222]">{factor.value}%</span>
              </div>
              <div className="w-full bg-[#F3E8FF] rounded-full h-2">
                <div
                  className="h-2 rounded-full transition-all duration-500"
                  style={{ 
                    width: `${factor.value}%`, 
                    backgroundColor: factor.color 
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  export default TailorMatching;