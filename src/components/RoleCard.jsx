import { motion } from "framer-motion";
import { HiCheckCircle } from "react-icons/hi";

export default function RoleCard({ title, icon: Icon, color, description, features, button }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="w-[340px] bg-white rounded-[20px] p-7 flex flex-col"
      style={{ boxShadow: "0px 10px 30px rgba(150,100,170,.10)" }}
    >
      <div
        className="w-[48px] h-[48px] rounded-[12px] flex items-center justify-center"
        style={{ background: color }}
      >
        <Icon className="text-white" size={22} />
      </div>

      <h2 className="mt-5 text-[22px] font-bold text-[#1A1A1A]">{title}</h2>

      <p className="mt-2 text-[14.5px] text-[#6B7280] leading-6">{description}</p>

      <div className="mt-5 space-y-2.5">
        {features.map((item) => (
          <div key={item} className="flex items-center gap-2">
            <HiCheckCircle size={16} className="text-[#22C55E] shrink-0" />
            <span className="text-[14.5px] text-[#374151]">{item}</span>
          </div>
        ))}
      </div>

      <button className="mt-6 text-[#7C5CFC] text-[15px] font-semibold text-left hover:translate-x-0.5 transition">
        {button} →
      </button>
    </motion.div>
  );
}