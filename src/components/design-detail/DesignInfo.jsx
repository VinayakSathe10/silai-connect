const DesignInfo = ({ includes }) => {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
        <h3 className="font-semibold text-[#222] text-lg mb-3">What's Included</h3>
        <ul className="space-y-2">
          {includes.map((item, index) => (
            <li key={index} className="flex items-start gap-3 text-sm text-gray-600">
              <span className="text-[#7C3AED] mt-1">•</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    );
  };
  
  export default DesignInfo;