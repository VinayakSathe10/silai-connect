import Navbar from "../components/Navbar";
import RoleCard from "../components/RoleCard";
import { HiUser, HiScissors, HiTruck } from "react-icons/hi";

const roles = [
  {
    title: "Customer",
    icon: HiUser,
    color: "linear-gradient(135deg, #7C5CFC 0%, #9D7BFF 100%)",
    description: "Get custom blouses stitched from expert tailors",
    features: ["AI Design Assistant", "Doorstep Pickup & Delivery", "Expert Tailors"],
    button: "Continue as Customer",
  },
  {
    title: "Tailor",
    icon: HiScissors,
    color: "#F4A0B5",
    description: "Join our network and grow your business",
    features: ["Get More Orders", "Flexible Schedule", "Earn More"],
    button: "Continue as Tailor",
  },
  {
    title: "Porter",
    icon: HiTruck,
    color: "#D9A926",
    description: "Deliver happiness with flexible timings",
    features: ["Flexible Hours", "Good Earnings", "Easy Delivery"],
    button: "Continue as Porter",
  },
];

export default function JoinPage() {
  return (
    <div
      className="min-h-screen"
      style={{
        background: "linear-gradient(180deg, #FBF4FB 0%, #FDF6F8 100%)",
        fontFamily: "Poppins",
      }}
    >
      <Navbar />

      <div className="max-w-[1120px] mx-auto pt-8 pb-20 px-4">
        <div className="text-center">
          <h1 className="text-[44px] font-extrabold leading-tight text-[#171717]">
            Join SilaiConnect
          </h1>
          <p className="mt-3 text-[17px] text-[#667085]">Choose your role to get started</p>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-7">
          {roles.map((role) => (
            <RoleCard key={role.title} {...role} />
          ))}
        </div>
      </div>
    </div>
  );
}