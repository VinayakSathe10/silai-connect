import { motion } from "framer-motion";
import { FaCut } from "react-icons/fa";

export default function SplashScreen() {
  return (
    <div className="relative flex items-center justify-center w-screen h-screen overflow-hidden">

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#6B46FF_0%,#8B5CF6_45%,#F3A5B8_100%)]" />

      {/* Top Left Blob */}
      <motion.div
        animate={{
          x: [0, 18, 0],
          y: [0, 18, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 10,
          ease: "easeInOut",
        }}
        className="absolute -left-12 -top-12 w-56 h-56 rounded-full bg-white/10 blur-md"
      />

      {/* Bottom Right Blob */}
      <motion.div
        animate={{
          x: [0, -20, 0],
          y: [0, -20, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 12,
          ease: "easeInOut",
        }}
        className="absolute -right-16 -bottom-16 w-72 h-72 rounded-full bg-pink-200/15 blur-xl"
      />

      {/* Small Glow */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
        }}
        transition={{
          repeat: Infinity,
          duration: 4,
        }}
        className="absolute right-24 top-1/3 w-16 h-16 rounded-full bg-white/15 blur-xl"
      />

      {/* Center Content */}
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.95,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 1,
        }}
        className="relative z-10 flex flex-col items-center"
      >
        {/* Logo Card */}
        <motion.div
          initial={{
            scale: 0.7,
            opacity: 0,
          }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          transition={{
            delay: 0.2,
            duration: 0.7,
          }}
          className="w-16 h-16 rounded-[18px]
          bg-white/15
          backdrop-blur-md
          border border-white/20
          shadow-2xl
          flex
          items-center
          justify-center"
        >
          <FaCut className="text-white text-3xl" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.5,
            duration: 0.6,
          }}
          className="mt-6 text-[52px] md:text-[60px] font-extrabold tracking-tight text-white"
        >
          SilaiConnect
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 0.85,
            y: 0,
          }}
          transition={{
            delay: 0.8,
            duration: 0.6,
          }}
          className="mt-2 text-sm md:text-base tracking-wide text-white/80"
        >
          Your AI Tailoring Companion
        </motion.p>
      </motion.div>
    </div>
  );
}