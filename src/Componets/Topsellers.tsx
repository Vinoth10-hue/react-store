import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface Author {
  name: string;
  image: string;
  isFollowing: boolean;
}

/* Animation variants */
const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

const Topsellers = () => {
  const [authors, setAuthors] = useState<Author[]>([]);

  useEffect(() => {
    fetch("https://randomuser.me/api/?results=5")
      .then((res) => res.json())
      .then((data) =>
        setAuthors(
          data.results.map((u: any) => ({
            name: u.name.first,
            image: u.picture.medium,
            isFollowing: false,
          }))
        )
      );
  }, []);

  const toggleFollow = (index: number) => {
    setAuthors((prev) =>
      prev.map((a, i) =>
        i === index ? { ...a, isFollowing: !a.isFollowing } : a
      )
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="bg-white p-5 rounded-xl shadow-sm"
    >
      <h2 className="text-lg font-bold mb-4">Top Sellers</h2>

      <motion.ul
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {authors.map((author, index) => (
          <motion.li
            key={author.name}
            variants={item}
            whileHover={{ x: 6 }}
            className="flex justify-between items-center mb-4"
          >
            <div className="flex items-center gap-3">
              <img
                src={author.image}
                className="w-10 h-10 rounded-full"
              />
              <span className="font-medium">{author.name}</span>
            </div>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => toggleFollow(index)}
              className={`px-3 py-1 rounded text-sm transition hover:cursor-pointer ${
                author.isFollowing
                  ? "bg-red-500 text-white"
                  : "bg-black text-white"
              }`}
            >
              {author.isFollowing ? "Following" : "Follow"}
            </motion.button>
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
};

export default Topsellers;