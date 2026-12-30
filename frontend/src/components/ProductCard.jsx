import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  ArrowUpRight,
  Check
} from "lucide-react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useStore();
  const [added, setAdded] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: "easeOut"
      }}
      whileHover={{ y: -7 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#2a1c14] shadow-lg transition-all duration-500 hover:border-[#d8ad78]/50 hover:shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
    >
      {/* PRODUCT IMAGE */}
      <Link
        to={`/product/${product._id}`}
        className="relative block shrink-0 overflow-hidden"
      >
        <motion.img
          src={
            product.image ||
            "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800"
          }
          alt={product.name}
          loading="lazy"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.7 }}
          className="h-56 w-full object-cover sm:h-64"
        />

        {/* IMAGE OVERLAY */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 transition duration-500 group-hover:opacity-90" />

        {/* FEATURED BADGE */}
        {product.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-[#d8ad78] px-3 py-1.5 text-[9px] font-bold tracking-widest text-[#21150f] sm:left-4 sm:top-4 sm:text-[10px]">
            HOUSE FAVOURITE
          </span>
        )}

        {/* VIEW PRODUCT ICON */}
        <span className="absolute bottom-4 right-4 grid h-10 w-10 translate-x-2 place-items-center rounded-full bg-[#f7efe4] text-[#21150f] opacity-0 shadow-lg transition duration-300 group-hover:translate-x-0 group-hover:opacity-100">
          <ArrowUpRight size={19} />
        </span>
      </Link>

      {/* PRODUCT DETAILS */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* CATEGORY AND PRICE */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-[10px] uppercase tracking-[.2em] text-gold sm:text-xs">
              {product.category}
            </p>

            <Link
              to={`/product/${product._id}`}
              className="mt-2 block break-words font-['Playfair_Display'] text-lg font-semibold transition-colors duration-300 hover:text-[#e4bc8b] sm:text-xl"
            >
              {product.name}
            </Link>
          </div>

          <span className="shrink-0 whitespace-nowrap text-sm font-bold text-gold sm:text-base">
            ₹{product.price}
          </span>
        </div>

        {/* DESCRIPTION */}
        <p className="mt-3 mb-5 min-h-[60px] text-xs leading-6 text-[#b9aaa0] sm:text-sm">
          {product.description}
        </p>

        {/* ADD TO CART */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={handleAddToCart}
          className={`mt-auto flex w-full shrink-0 items-center justify-center gap-2 rounded-full border py-3.5 text-[10px] font-bold tracking-widest transition-all duration-300 sm:text-xs ${
            added
              ? "border-green-500 bg-green-500/15 text-green-400"
              : "btn-outline hover:border-[#d8ad78] hover:bg-[#d8ad78] hover:text-[#21150f]"
          }`}
        >
          <AnimatePresence mode="wait">
            {added ? (
              <motion.span
                key="added"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="flex items-center gap-2"
              >
                <Check size={17} />
                ADDED TO BAG
              </motion.span>
            ) : (
              <motion.span
                key="add"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="flex items-center gap-2"
              >
                <ShoppingBag size={15} />
                ADD TO BAG
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.article>
  );
}