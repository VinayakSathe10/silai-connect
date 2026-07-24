const DesignInfo = ({ includes }) => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative z-10">
      <h3 className="font-semibold text-[#222] text-base mb-3">What's Included</h3>
      <ul className="space-y-2">
        {includes.map((item, index) => (
          <li key={index} className="flex items-start gap-2.5 text-sm text-gray-600">
            <span className="text-green-500 text-base flex-shrink-0">✅</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DesignInfo;