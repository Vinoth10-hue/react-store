import { motion } from "framer-motion";

const Hero = () => {
  return (
    <motion.section
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
      }}
      className="mb-10 bg-white p-8 rounded-2xl shadow-sm"
    >
      <motion.h1
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.15, duration: 0.45 }}
        className="text-3xl font-semibold tracking-tight  font-hero text-gray-900 "
      >
        Discover Products You’ll Love
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.45 }}
        className="mt-3 max-w-xl text-gray-600"
      >
        Explore trending items, top sellers, and smart filters — all in one
        place.
      </motion.p>
    </motion.section>
  );
};

export default Hero;
