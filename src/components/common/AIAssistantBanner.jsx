import { useNavigate } from "react-router-dom";
import { HiSparkles } from "react-icons/hi";

const AIAssistantBanner = ({ 
  title = "Not sure what to pick?",
  description = "Let our AI Design Assistant recommend the perfect style",
  buttonText = "Try AI",
  navigateTo = "/ai-designer",
  className = "",
  variant = "default", // "default" | "compact" | "full"
}) => {
  const navigate = useNavigate();

  const variants = {
    default: {
      container: "bg-gradient-to-r from-[#7C3AED] to-[#A78BFA] rounded-2xl p-6",
      title: "text-white font-semibold text-lg",
      description: "text-white/80 text-sm",
      button: "bg-white text-[#7C3AED] hover:bg-gray-50 shadow-lg hover:shadow-xl",
      iconBg: "bg-white/20",
      icon: "text-white",
    },
    compact: {
      container: "bg-gradient-to-r from-[#7C3AED] to-[#A78BFA] rounded-xl p-4",
      title: "text-white font-semibold text-base",
      description: "text-white/80 text-xs",
      button: "bg-white text-[#7C3AED] hover:bg-gray-50 shadow-md hover:shadow-lg text-sm px-4 py-1.5",
      iconBg: "bg-white/20 w-10 h-10",
      icon: "text-white text-xl",
    },
    full: {
      container: "bg-gradient-to-r from-[#7C3AED] to-[#A78BFA] rounded-2xl p-8",
      title: "text-white font-bold text-2xl",
      description: "text-white/90 text-base",
      button: "bg-white text-[#7C3AED] hover:bg-gray-50 shadow-xl hover:shadow-2xl px-8 py-3 text-lg",
      iconBg: "bg-white/20 w-14 h-14",
      icon: "text-white text-3xl",
    },
  };

  const currentVariant = variants[variant] || variants.default;

  return (
    <div className={`${currentVariant.container} ${className}`}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className={`${currentVariant.iconBg} rounded-full flex items-center justify-center flex-shrink-0`}>
            <HiSparkles className={currentVariant.icon} />
          </div>
          <div>
            <h3 className={currentVariant.title}>{title}</h3>
            <p className={currentVariant.description}>{description}</p>
          </div>
        </div>
        <button
          onClick={() => navigate(navigateTo)}
          className={`${currentVariant.button} px-6 py-2.5 rounded-full font-semibold transition flex items-center gap-2 whitespace-nowrap`}
        >
          {buttonText} →
        </button>
      </div>
    </div>
  );
};

export default AIAssistantBanner;
