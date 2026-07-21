import { motion } from "framer-motion";

export default function BackgroundBlobs() {
  return (
    <>
      <motion.div
        animate={{
          y: [0, -30, 0],
          x: [0, 15, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 8,
        }}
        className="absolute w-72 h-72 rounded-full bg-purple-600/20 blur-3xl right-[-80px] top-[-80px]"
      />

      <motion.div
        animate={{
          y: [0, 40, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 10,
        }}
        className="absolute w-80 h-80 rounded-full bg-pink-500/10 blur-3xl left-[-100px] bottom-[-80px]"
      />
    </>
  );
}