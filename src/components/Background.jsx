import { motion } from "framer-motion";

function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        animate={{
          x: [0, 150, -100, 0],
          y: [0, -120, 80, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 20,
        }}
        className="absolute w-96 h-96 rounded-full bg-cyan-500/20 blur-3xl top-10 left-10"
      />

      <motion.div
        animate={{
          x: [0, -120, 100, 0],
          y: [0, 150, -100, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 25,
        }}
        className="absolute w-[500px] h-[500px] rounded-full bg-purple-500/20 blur-3xl bottom-0 right-0"
      />
    </div>
  );
}

export default Background;