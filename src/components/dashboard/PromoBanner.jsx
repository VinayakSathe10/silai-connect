export default function PromoBanner() {
    return (
      <div
        className="flex items-center justify-between px-5 sm:px-6 py-4 rounded-xl mb-6"
        style={{ background: "linear-gradient(135deg,#7C5CFC 0%,#EC4899 100%)" }}
      >
        <div className="flex items-center gap-4">
          <span className="text-2xl sm:text-3xl">🎁</span>
          <div>
            <p className="text-white font-bold text-base sm:text-lg leading-tight">
              20% off this weekend!
            </p>
            <p className="text-white/90 text-sm">
              Use code <span className="font-bold">WEEKEND20</span> · Expires Sunday
            </p>
          </div>
        </div>
        <button className="shrink-0 bg-white text-[#7C5CFC] text-sm sm:text-base font-semibold px-4 sm:px-6 py-2 rounded-full hover:shadow-lg transition">
          Shop Now
        </button>
      </div>
    );
  }