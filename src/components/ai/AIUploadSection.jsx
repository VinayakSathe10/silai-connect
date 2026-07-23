import { HiUpload } from "react-icons/hi";

const AIUploadSection = ({ onUpload, className = "" }) => {
  return (
    <div className={`bg-white rounded-2xl p-6 shadow-sm border border-gray-100 ${className}`}>
      <h3 className="font-semibold text-[#222] text-lg mb-3">Upload Your Fabric</h3>
      
      <div 
        className="border-2 border-dashed border-[#D1C4E8] rounded-xl p-6 text-center hover:border-[#7C3AED] transition cursor-pointer"
        onClick={onUpload}
      >
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 bg-[#F3E8FF] rounded-full flex items-center justify-center">
            <HiUpload className="text-[#7C3AED] text-xl" />
          </div>
          <p className="text-sm font-medium text-[#222]">Click to upload fabric</p>
          <p className="text-xs text-gray-400">PNG, JPG up to 10MB</p>
        </div>
      </div>
    </div>
  );
};

export default AIUploadSection;