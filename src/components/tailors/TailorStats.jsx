export default function TailorStats({ count }) {
    return (
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg sm:text-xl font-bold text-[#1A1A1A]">
          Find a Tailor
        </h2>
        <span className="text-sm text-[#9CA3AF]">
          {count} tailors found
        </span>
      </div>
    );
  }