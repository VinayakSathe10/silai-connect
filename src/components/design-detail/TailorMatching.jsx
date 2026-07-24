const TailorMatching = () => {
  const factors = [
    { name: "Design Specialty Match", value: 35 },
    { name: "Customer Rating", value: 25 },
    { name: "Distance from Hub", value: 20 },
    { name: "Availability", value: 15 },
    { name: "Completion Rate", value: 5 }
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
      <h3 className="font-semibold text-[#222] text-lg">AI Tailor Matching</h3>
      <p className="text-sm text-gray-500 mt-1 mb-4">Ranked by 5-factor algorithm</p>
      
      <div className="space-y-3">
        {factors.map((factor) => (
          <div key={factor.name}>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">{factor.name}</span>
              <span className="font-semibold text-[#222]">{factor.value}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TailorMatching;