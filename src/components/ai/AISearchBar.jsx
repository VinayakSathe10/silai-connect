import { HiSearch, HiUpload } from "react-icons/hi";

const AISearchBar = ({ 
  value, 
  onChange, 
  onGenerate, 
  onUpload,
  placeholder = "Describe your dream design...",
  className = "",
}) => {
  const suggestions = [
    "Simple blouse for daily wear",
    "Bridal blouse with heavy work",
    "Modern office wear blouse",
    "Party wear with backless design",
  ];

  return (
    <div className={`bg-white rounded-2xl p-6 shadow-sm border border-gray-100 ${className}`}>
      {/* AI Assistant Header */}
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 bg-[#F3E8FF] rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-[#7C3AED] text-xl">✨</span>
        </div>
        <div>
          <h3 className="font-semibold text-[#222] text-lg">AI Assistant</h3>
          <p className="text-gray-600 text-sm mt-1 leading-relaxed">
            Hello! I'm your AI design assistant. I can help you create the perfect blouse design. 
            Describe what you're looking for, or upload a photo of your fabric for personalized recommendations!
          </p>
        </div>
      </div>

      {/* Try these suggestions */}
      <div className="mb-4 ml-13">
        <p className="text-sm text-gray-500 mb-2">Try these:</p>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => onChange({ target: { value: suggestion } })}
              className="text-xs bg-[#F3E8FF] text-[#7C3AED] px-3 py-1.5 rounded-full hover:bg-[#EAD7FF] transition whitespace-nowrap"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Search Input with Generate Button */}
      <div className="flex flex-col sm:flex-row gap-3 ml-13">
        <div className="flex-1 relative">
          <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            onKeyDown={(e) => e.key === 'Enter' && onGenerate()}
            className="w-full h-12 rounded-full bg-[#EFF1F4] border-none outline-none pl-12 pr-4 text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-[#7C3AED] transition"
          />
        </div>
        <button
          onClick={onGenerate}
          className="px-8 py-2.5 bg-[#7C3AED] text-white rounded-full font-medium hover:bg-[#6D28D9] transition whitespace-nowrap"
        >
          Generate
        </button>
      </div>
    </div>
  );
};

export default AISearchBar;