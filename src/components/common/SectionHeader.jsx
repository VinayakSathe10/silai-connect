import { useNavigate } from "react-router-dom";

export default function SectionHeader({ title, link, navigateTo }) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (navigateTo) {
      navigate(navigateTo);
    }
  };

  return (
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-lg sm:text-xl font-bold text-[#1A1A1A]">{title}</h2>
      <button 
        onClick={handleClick}
        className="text-sm sm:text-base font-semibold text-[#7C5CFC] hover:text-[#6B4CE0] transition whitespace-nowrap"
      >
        {link} →
      </button>
      <hi>common</hi>
    </div>
  );
}