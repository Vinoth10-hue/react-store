import { useState, useEffect } from "react";
import { useFilter } from "./FilterContext";
import axios from "axios";
import BooksCard from "./BooksCard";
import { motion, AnimatePresence } from "framer-motion";

const MainContent = () => {
  const { searchQuery, selectedCategory, minPrice, maxPrice, keyWords } =
    useFilter();

  const [products, setProducts] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 12;
  const totalProducts = 100;
  const totalPages = Math.ceil(totalProducts / itemsPerPage);

  useEffect(() => {
    let url = `https://dummyjson.com/products?limit=${itemsPerPage}&skip=${
      (currentPage - 1) * itemsPerPage
    }`;

    if (keyWords) {
      url = `https://dummyjson.com/products/search?q=${keyWords}`;
    }

    axios.get(url).then((res) => setProducts(res.data.products));
  }, [currentPage, keyWords]);

  const filteredProducts = products
    .filter((p) => (selectedCategory ? p.category === selectedCategory : true))
    .filter((p) => (minPrice !== undefined ? p.price >= minPrice : true))
    .filter((p) => (maxPrice !== undefined ? p.price <= maxPrice : true))
    .filter((p) =>
      searchQuery
        ? p.title.toLowerCase().includes(searchQuery.toLowerCase())
        : true
    );

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredProducts.map((product) => (
            <BooksCard
              key={product.id}
              id={product.id}
              title={product.title}
              image={product.thumbnail}
              price={product.price}
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Pagination */}
      <div className="flex justify-center gap-2 mt-10">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
          className="px-4 py-2 bg-white rounded-full shadow disabled:opacity-50 hover:cursor-pointer"
        >
          Prev
        </button>

        {[1, 2, 3, 4, 5].map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`px-4 py-2 rounded-full hover:cursor-pointer ${
              currentPage === page
                ? "bg-indigo-600 text-white"
                : "bg-white shadow"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => setCurrentPage((p) => p + 1)}
          className="px-4 py-2 bg-white rounded-full shadow hover:cursor-pointer " 
        >
          Next
        </button>
      </div>
    </>
  );
};

export default MainContent;
