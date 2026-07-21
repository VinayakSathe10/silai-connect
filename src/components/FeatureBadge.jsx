export default function FeatureBadge({ icon, title }) {
  return (
    <div
      className="px-4 py-2
      rounded-full
      border border-white/10
      bg-white/5
      backdrop-blur-xl
      text-gray-200
      text-sm
      hover:scale-105
      transition"
    >
      {icon} {title}
    </div>
  );
}