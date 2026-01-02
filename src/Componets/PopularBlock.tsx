import { MessageCircle, ThumbsUp } from "lucide-react";
import { motion } from "framer-motion";

const blogs = [
  { title: "My Amazing Blog", author: "John", like: 133, comment: 200 },
  {
    title: "Top Deals You Shouldn't Miss",
    author: "Sarah",
    like: 245,
    comment: 180,
  },
  {
    title: "Why This Product Is Trending",
    author: "Michael",
    like: 320,
    comment: 260,
  },
   { title: "My Amazing Blog", author: "John", like: 133, comment: 200 },
  {
    title: "Top Deals You Shouldn't Miss",
    author: "Sarah",
    like: 245,
    comment: 180,
  },
  {
    title: "Why This Product Is Trending",
    author: "Michael",
    like: 320,
    comment: 260,
  },
];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

const PopularBlock = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="bg-white p-5 rounded-xl shadow-sm"
    >
      <h2 className="text-lg font-bold mb-4">Popular Blogs</h2>

      <motion.ul variants={container} initial="hidden" animate="visible">
        {blogs.map((b) => (
          <motion.li
            key={b.title}
            variants={item}
            whileHover="hover"
            initial="rest"
            animate="rest"
            className="mb-4 cursor-pointer"
          >
            <h3 className="font-semibold">{b.title}</h3>
            <p className="text-sm text-gray-500">Published by {b.author}</p>

            {/* ICONS */}
            <div className="flex gap-6 mt-2 text-sm text-gray-500">
              {/* COMMENT ICON */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="flex items-center gap-1 cursor-pointer group"
              >
                <MessageCircle
                  size={16}
                  className="transition-colors duration-200 group-hover:text-blue-600"
                />
                <span className="transition-colors duration-200 group-hover:text-blue-600">
                  {b.comment}
                </span>
              </motion.div>

              {/* LIKE ICON */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="flex items-center gap-1 cursor-pointer group"
              >
                <ThumbsUp
                  size={16}
                  className="transition-colors duration-200 group-hover:text-red-600"
                />
                <span className="transition-colors duration-200 group-hover:text-red-600">
                  {b.like}
                </span>
              </motion.div>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
};

export default PopularBlock;
