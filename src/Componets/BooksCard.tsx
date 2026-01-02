import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface BooksProps {
  id: string;
  title: string;
  image: string;
  price: number;
}

const BooksCard = ({ id, title, image, price }: BooksProps) => {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260 }}
    >
      <Link
        to={`/product/${id}`}
        className="
          group
          block
          bg-white
          rounded-xl
          overflow-hidden
          shadow-sm
          hover:shadow-lg
          transition
        "
      >
        {/* IMAGE WRAPPER */}
        {/* IMAGE WRAPPER */}
        <div className="relative w-full h-48 flex items-center justify-center overflow-hidden">
          <img
            src={image}
            alt={title}
            className="
      max-h-full
      max-w-full
      object-contain
      transition-transform
      duration-500
      group-hover:scale-105
    "
          />
        </div>

        {/* CONTENT */}
        <div className="p-4">
          <h2 className="font-semibold truncate">{title}</h2>
          <p className="mt-1 text-indigo-600 font-bold">${price}</p>

          {/* HOVER BUTTON */}
          <button
            className="
              mt-4
              w-full
              py-2
              rounded-lg
              bg-indigo-500
              text-white
              text-sm
              opacity-0
              translate-y-2
              group-hover:opacity-100
              group-hover:translate-y-0
              transition-all
              duration-300
              hover:bg-indigo-700
              cursor-pointer
            "
          >
            View Details
          </button>
        </div>
      </Link>
    </motion.div>
  );
};

export default BooksCard;
