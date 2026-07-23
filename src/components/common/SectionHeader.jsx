// import { useNavigate } from "react-router-dom";

// export default function SectionHeader({ title, link, navigateTo }) {
//   const navigate = useNavigate();

//   const handleClick = () => {
//     if (navigateTo) {
//       navigate(navigateTo);
//     }
//   };

//   return (
//     <div className="flex items-center justify-between mb-4">
//       <h2 className="text-lg sm:text-xl font-bold text-[#1A1A1A]">{title}</h2>
//       <button 
//         onClick={handleClick}
//         className="text-sm sm:text-base font-semibold text-[#7C5CFC] hover:text-[#6B4CE0] transition whitespace-nowrap"
//       >
//         {link} →
//       </button>
//       <hi>common</hi>
//     </div>
//   );
// }



// import { useNavigate } from "react-router-dom";

// const SectionHeader = ({ 
//   title, 
//   link = "See All", 
//   navigateTo,
//   onSeeAll,
//   className = "" 
// }) => {
//   const navigate = useNavigate();

//   const handleClick = () => {
//     if (onSeeAll) {
//       onSeeAll();
//     } else if (navigateTo) {
//       navigate(navigateTo);
//     }
//   };

//   return (
//     <div className={`flex items-center justify-between mb-4 ${className}`}>
//       <h2 className="text-lg sm:text-xl font-bold text-[#1A1A1A]">
//         {title}
//       </h2>
      
//       <button 
//         onClick={handleClick}
//         className="text-sm sm:text-base font-semibold text-[#7C5CFC] hover:text-[#6B4CE0] transition-all hover:gap-2 flex items-center gap-1.5 whitespace-nowrap"
//       >
//         {link} →
//       </button>
//     </div>
//   );
// };

// export default SectionHeader;



import { useNavigate } from "react-router-dom";

const SectionHeader = ({ 
  title, 
  link = "See All", 
  navigateTo,
  onSeeAll,
  className = "" 
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onSeeAll) {
      onSeeAll();
    } else if (navigateTo) {
      navigate(navigateTo);
    }
  };

  return (
    <div className={`flex items-center justify-between mb-4 ${className}`}>
      <h2 className="text-lg sm:text-xl font-bold text-[#1A1A1A]">
        {title}
      </h2>
      
      <button 
        onClick={handleClick}
        className="text-sm sm:text-base font-semibold text-[#7C5CFC] hover:text-[#6B4CE0] transition-all flex items-center gap-1.5 whitespace-nowrap hover:gap-2"
      >
        {link} →
      </button>
    </div>
  );
};

export default SectionHeader;