import { useState, useEffect } from "react";
import { useFilter } from "./FilterContext";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut",
      staggerChildren: 0.06,
    },
  },
};

const item = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0 },
};

const Sidebar = () => {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    setKeyWords,
  } = useFilter();

  const [categories, setCategories] = useState<string[]>([]);
  const keyWords = ["apple", "watch", "fashion", "trend", "shoes", "shirt"];

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) =>
        setCategories([...new Set(data.products.map((p: any) => p.category))])
      );
  }, []);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="bg-white p-5 h-full rounded-xl shadow-sm"
    >
      {/* Title */}
      <motion.h1 variants={item} className="text-2xl font-bold mb-8">
        React Store
      </motion.h1>

      {/* Search */}
      <motion.input
        variants={item}
        type="text"
        className="border border-gray-400 outline-none rounded-md px-3 py-2 w-full mb-4"
        placeholder="Search Product"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        whileFocus={{ scale: 1.02 }}
      />

      {/* Price */}
      <motion.div variants={item} className="flex gap-2 mb-4">
        <input
          type="number"
          placeholder="Min"
          className="border border-gray-400 outline-none rounded-md px-3 py-2 w-full"
          value={minPrice ?? ""}
          onChange={(e) =>
            setMinPrice(e.target.value ? Number(e.target.value) : undefined)
          }
        />
        <input
          type="number"
          placeholder="Max"
          className="border border-gray-400 outline-none rounded-md px-3 py-2 w-full"
          value={maxPrice ?? ""}
          onChange={(e) =>
            setMaxPrice(e.target.value ? Number(e.target.value) : undefined)
          }
        />
      </motion.div>

      {/* Categories */}
      <motion.h2 variants={item} className="font-semibold mb-3">
        Categories
      </motion.h2>

      {categories.map((c) => (
        <motion.label
          key={c}
          variants={item}
          whileHover={{ x: 6 }}
          className="flex items-center mb-2 cursor-pointer"
        >
          <input
            type="radio"
            checked={selectedCategory === c}
            onChange={() => setSelectedCategory(c)}
            className="mr-2"
          />
          {c.toUpperCase()}
        </motion.label>
      ))}

      {/* Keywords */}
      <motion.h2 variants={item} className="font-semibold mt-6 mb-3">
        Keywords
      </motion.h2>

      {keyWords.map((k) => (
        <motion.button
          key={k}
          variants={item}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setKeyWords(k)}
          className="block w-full text-left mb-2 px-3 py-2 rounded hover:bg-gray-200 cursor-pointer"
        >
          {k.toUpperCase()}
        </motion.button>
      ))}

      {/* Reset */}
      <motion.button
        variants={item}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          setSearchQuery("");
          setSelectedCategory("");
          setMinPrice(undefined);
          setMaxPrice(undefined);
          setKeyWords("");
        }}
        className="w-full mt-6 py-2 bg-black text-white rounded hover:cursor-pointer"
      >
        Reset Filters
      </motion.button>
    </motion.div>
  );
};

export default Sidebar;
