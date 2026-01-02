import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";

interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  rating: number;
  images: string[];
}

export const ProductCard = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (!id) return;

    axios
      .get<Product>(`https://dummyjson.com/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  // -------- Loading State (not ugly text) --------
  if (!product) {
    return (
      <div className="p-10">
        <motion.div
          className="h-6 w-40 bg-gray-200 rounded mb-4"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ repeat: Infinity, duration: 1.2 }}
        />
        <motion.div
          className="h-60 w-1/2 bg-gray-200 rounded"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ repeat: Infinity, duration: 1.2 }}
        />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="p-8 max-w-5xl"
    >
      {/* Back Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate(-1)}
        className="mb-6 px-5 py-2 bg-black text-white rounded hover:cursor-pointer"
      >
        ← Back
      </motion.button>

      {/* Content */}
      <div className="flex flex-col md:flex-row gap-10">
        {/* Image */}
        <motion.img
          src={product.images[0]}
          alt={product.title}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          whileHover={{ scale: 1.03 }}
          className="w-full md:w-1/2 rounded shadow-md hover:cursor-pointer"
        />

        {/* Details */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.12 },
            },
          }}
        >
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0 },
            }}
            className="text-3xl font-bold mb-4"
          >
            {product.title}
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0 },
            }}
            className="text-gray-700 mb-6 max-w-lg"
          >
            {product.description}
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0 },
            }}
            className="flex gap-10 text-lg font-medium"
          >
            <p>💰 ${product.price}</p>
            <p>⭐ {product.rating}</p>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};