import { HiArrowLeft } from "react-icons/hi";
import { HiScissors } from "react-icons/hi";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="w-full">
      <div className="max-w-[1120px] mx-auto h-16 flex items-center justify-between px-4">
        <Link
          to="/login"
          className="flex items-center gap-2 text-[#475467] hover:text-[#101828] transition"
        >
          <HiArrowLeft className="text-[16px]" />
          <span className="text-[15px] font-medium">Back</span>
        </Link>

        <Link to="/" className="flex items-center gap-2">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #8B5CF6 0%, #C084FC 100%)" }}
          >
            <HiScissors className="text-white text-[22px]" />
          </div>
          <h1 className="text-[20px] font-bold">
            <span className="text-[#7C5CFC]">Silai</span>
            <span className="text-[#C9A0F5]">Connect</span>
          </h1>
        </Link>

        <Link to="/login" className="text-[15px] font-medium text-[#101828] hover:text-[#7C5CFC]">
          Login
        </Link>
      </div>
    </header>
  );
}