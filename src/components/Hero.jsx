import {
  FaMagic,
  FaTruck,
  FaUserTie,
  FaMapMarkerAlt,
  FaCut,
} from "react-icons/fa";

import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import BackgroundBlobs from "./BackgroundBlobs";
import FeatureBadge from "./FeatureBadge";
import TestimonialCard from "./TestimonialCard";

export default function Hero() {
    const navigate = useNavigate();
  return (
    <section className="relative min-h-screen flex justify-center items-center overflow-hidden px-5">

      <BackgroundBlobs />

      <div className="max-w-6xl mx-auto text-center relative z-10">

        <motion.div
          initial={{ scale: .7, opacity:0 }}
          animate={{ scale:1, opacity:1 }}
          transition={{ duration:.8 }}
          className="mx-auto
          w-20 h-20
          rounded-3xl
          bg-gradient-to-br
          from-purple-500
          via-violet-500
          to-pink-300
          flex
          items-center
          justify-center
          shadow-2xl"
        >
          <FaCut className="text-white text-4xl"/>
        </motion.div>

        <motion.h1
        initial={{y:40,opacity:0}}
        animate={{y:0,opacity:1}}
        transition={{delay:.3}}
        className="text-5xl md:text-7xl font-black mt-8 text-white">

          Premium Tailoring,

          <br/>

          <span className="bg-gradient-to-r from-pink-300 to-yellow-300 bg-clip-text text-transparent">
            At Your Doorstep
          </span>

        </motion.h1>

        <motion.p
        initial={{opacity:0}}
        animate={{opacity:1}}
        transition={{delay:.6}}
        className="text-gray-300 mt-8 text-xl max-w-xl mx-auto">

          AI-powered design recommendations,
          expert tailors,
          doorstep pickup & delivery.

        </motion.p>

        <div className="flex flex-wrap justify-center gap-3 mt-10">

          <FeatureBadge icon={<FaMagic />} title="AI Design Assistant"/>

          <FeatureBadge icon={<FaTruck />} title="Doorstep Pickup"/>

          <FeatureBadge icon={<FaUserTie />} title="Expert Tailors"/>

          <FeatureBadge icon={<FaMapMarkerAlt />} title="Live Tracking"/>

        </div>

        <div className="flex justify-center">
          <TestimonialCard/>
        </div>

        <div className="mt-14 space-y-5">

          <button
  onClick={() => navigate("/join")}
  className="
    w-full
    max-w-5xl
    rounded-2xl
    py-5
    text-xl
    font-bold
    bg-gradient-to-r
    from-violet-600
    to-purple-500
    text-white
    hover:scale-105
    duration-300
  "
>
  Get Started Free
</button>

          <button
          className="w-full
          max-w-5xl
          rounded-2xl
          py-5
          bg-white/10
          border
          border-white/10
          backdrop-blur-xl
          text-white
          hover:bg-white/20">

            I Already Have an Account

          </button>

          <p className="text-gray-400">

            Are you a tailor or partner?

            <span className="text-pink-400 ml-2 cursor-pointer hover:underline">
              Partner with us
            </span>

          </p>

        </div>

      </div>

    </section>
  );
}