const CategoryFilter = ({ categories, activeCategory, setActiveCategory }) => {
    return (
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
              activeCategory === category
                ? "bg-[#7C3AED] text-white shadow-md shadow-[#7C3AED]/25"
                : "bg-[#ECECEC] text-[#475569] hover:bg-gray-300"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    );
  };
  
  export default CategoryFilter;