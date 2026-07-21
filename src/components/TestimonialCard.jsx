    import { FaStar } from "react-icons/fa";

export default function TestimonialCard() {
  return (
    <div
      className="mt-10
      bg-white/5
      border border-white/10
      rounded-2xl
      backdrop-blur-xl
      p-6
      max-w-md"
    >
      <div className="flex gap-1 text-yellow-400">
        {[...Array(5)].map((_, i) => (
          <FaStar key={i} />
        ))}
      </div>

      <p className="text-gray-200 mt-3">
        "Got my bridal blouse stitched in just 3 days.
        Absolutely loved the quality!"
      </p>

      <p className="text-gray-400 text-sm mt-4">
        — Priya M., Bangalore
      </p>
    </div>
  );
}