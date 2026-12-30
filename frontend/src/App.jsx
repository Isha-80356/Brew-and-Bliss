import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  Link,
  useNavigate,
  useParams
} from "react-router-dom";

import { motion, AnimatePresence } from "framer-motion";

import {
  ArrowRight,
  Coffee,
  Leaf,
  Clock3,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  Search,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  X,
  UserRound,
  MapPin,
  TrendingUp
} from "lucide-react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProductCard from "./components/ProductCard";
import Reveal from "./components/Reveal";

import { useStore } from "./context/StoreContext";
import api from "./api";
const categories = [
  "All",
  "Espresso",
  "Latte",
  "Cold Brew",
  "Coffee Beans",
  "Iced Coffee",
  "Tea"
];

const orderStatuses = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled"
];

const money = (n) =>
  `₹${Number(n || 0).toLocaleString("en-IN")}`;

function PageIntro({ eyebrow, title, text }) {
  return (
    <div className="mb-10 text-center">
      <p className="text-xs font-bold uppercase tracking-[.28em] gold">
        {eyebrow}
      </p>

      <h1 className="serif mt-3 text-4xl md:text-6xl">
        {title}
      </h1>

      {text && (
        <p className="muted mx-auto mt-4 max-w-xl text-sm leading-7">
          {text}
        </p>
      )}
    </div>
  );
}

// HOME PAGE

function Home() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    api.get("/products?featured=true")
      .then(({ data }) => {
        if (active) setProducts(data);
      })
      .catch((err) => {
        console.error(err);
        if (active) {
          setError("Could not load featured products.");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative isolate min-h-[650px] overflow-hidden sm:min-h-[680px]">

        <div className="absolute inset-0 -z-20 bg-[url('https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=2000')] bg-cover bg-center" />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1b110c]/95 via-[#1b110c]/85 to-[#1b110c]/60" />

        <div className="container-wide grid min-h-[650px] items-center gap-12 px-5 py-16 sm:min-h-[680px] sm:py-20 md:grid-cols-[1.1fr_.9fr]">

          {/* HERO TEXT */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="relative z-10"
          >
            <p className="mb-5 flex items-center gap-3 text-[10px] font-bold tracking-[.22em] gold sm:text-xs sm:tracking-[.28em]">
              <span className="h-px w-8 bg-[#d8ad78] sm:w-10" />
              SMALL BATCH. BIG COMFORT.
            </p>

            <h1 className="serif max-w-2xl text-5xl leading-[1.12] sm:text-6xl md:text-7xl lg:text-8xl">
              Life begins
              <br />
              with <span className="gold italic">coffee.</span>
            </h1>

            <p className="muted mt-6 max-w-md text-sm leading-7 sm:mt-7 sm:text-base sm:leading-8">
              Slow mornings, soulful sips. Discover beautifully
              crafted coffee made to turn everyday moments into
              something special.
            </p>

            {/* BUTTONS */}
            <div className="mt-8 flex flex-col gap-3 min-[400px]:flex-row sm:mt-9">

              <Link
                to="/menu"
                className="btn-gold inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-center text-xs font-bold tracking-widest transition duration-300 hover:scale-105 sm:px-7"
              >
                EXPLORE THE MENU
                <ArrowRight size={16} />
              </Link>

              <a
                href="#story"
                className="outline-btn inline-flex items-center justify-center rounded-full px-7 py-4 text-xs font-bold tracking-widest transition duration-300 hover:scale-105"
              >
                OUR STORY
              </a>

            </div>

            {/* STATS */}
            <div className="mt-10 grid grid-cols-3 gap-3 border-t border-white/15 pt-6 sm:mt-14 sm:gap-8 sm:pt-7">

              <div>
                <p className="serif text-xl gold sm:text-2xl">
                  100%
                </p>
                <p className="muted mt-1 text-[9px] sm:text-xs">
                  ARABICA BEANS
                </p>
              </div>

              <div>
                <p className="serif text-xl gold sm:text-2xl">
                  18h
                </p>
                <p className="muted mt-1 text-[9px] sm:text-xs">
                  SLOW BREWED
                </p>
              </div>

              <div>
                <p className="serif text-xl gold sm:text-2xl">
                  Fresh
                </p>
                <p className="muted mt-1 text-[9px] sm:text-xs">
                  EVERY SINGLE DAY
                </p>
              </div>

            </div>
          </motion.div>

          {/* HERO IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: 4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.1, delay: 0.2 }}
            className="relative mx-auto mt-4 w-full max-w-md md:mt-0"
          >
            <div className="absolute -inset-3 rounded-full border border-[#d8ad78]/30 sm:-inset-5" />

            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1000"
              alt="Freshly brewed coffee"
              loading="eager"
              className="h-[260px] w-full rounded-[48%_48%_20px_20px] object-cover shadow-2xl sm:h-[380px] md:h-[420px] lg:h-[490px]"
            />

            <div className="glass absolute -bottom-5 left-2 rounded-xl p-3 sm:-bottom-7 sm:-left-5 sm:rounded-2xl sm:p-5">
              <p className="gold text-[9px] tracking-widest sm:text-xs">
                THE PERFECT PAUSE
              </p>

              <p className="serif mt-1 text-base sm:text-xl">
                Made with intention.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* FEATURES */}
      <section className="border-y border-white/10 bg-[#2a1c14] py-7 sm:py-8">

        <div className="container-wide grid gap-6 px-5 text-center sm:grid-cols-3">

          <div className="flex items-center justify-center gap-3">
            <Coffee className="gold shrink-0" />
            <span className="text-xs sm:text-sm">
              Thoughtfully sourced
            </span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <Leaf className="gold shrink-0" />
            <span className="text-xs sm:text-sm">
              Freshly roasted
            </span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <Clock3 className="gold shrink-0" />
            <span className="text-xs sm:text-sm">
              Crafted with patience
            </span>
          </div>

        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="container-wide px-5 py-16 sm:py-20 md:py-24">

        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <p className="text-[10px] tracking-[.25em] gold sm:text-xs">
              A CUP ABOVE THE REST
            </p>

            <h2 className="serif mt-3 text-3xl sm:text-4xl md:text-5xl">
              The crowd favourites
            </h2>
          </div>

          <Link
            to="/menu"
            className="text-sm gold transition hover:text-[#f5d4a8]"
          >
            View all coffee →
          </Link>

        </div>

        {error && (
          <p className="mb-5 text-center text-red-300">
            {error}
          </p>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {products.map((product, index) => (
            <Reveal key={product._id} delay={index * 0.12}>
              <ProductCard
                product={product}
                index={index}
              />
            </Reveal>
          ))}

        </div>

        {products.length === 0 && !error && (
          <p className="muted py-8 text-center">
            Loading our favourites…
          </p>
        )}

      </section>

      {/* STORY SECTION */}
      <Reveal>
        <section
          id="story"
          className="scroll-mt-20 bg-[#2a1c14] px-5 py-16 sm:py-20 md:py-24"
        >

          <div className="container-wide grid items-center gap-10 md:grid-cols-2 md:gap-12">

            <img
              src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1200"
              alt="Coffee shop interior"
              loading="lazy"
              className="h-[260px] w-full rounded-2xl object-cover sm:h-[350px] md:h-[420px]"
            />

            <div>

              <p className="text-[10px] tracking-[.25em] gold sm:text-xs">
                OUR LITTLE PHILOSOPHY
              </p>

              <h2 className="serif mt-4 text-3xl leading-tight sm:text-4xl md:text-5xl">
                Good coffee.
                <br />
                <span className="gold italic">
                  Better moments.
                </span>
              </h2>

              <p className="muted mt-5 text-sm leading-7 sm:mt-6 sm:leading-8">
                We believe coffee is more than a drink. It is a
                ritual, a reason to connect, and a moment to breathe.
                We choose quality beans, respect the craft, and make
                every cup with care.
              </p>

              <Link
                to="/menu"
                className="btn-gold mt-7 inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-xs font-bold transition duration-300 hover:scale-105"
              >
                FIND YOUR FAVOURITE
                <ArrowRight size={16} />
              </Link>

            </div>

          </div>
        </section>
      </Reveal>

    </>
  );
}


// MENU PAGE

function Menu() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/products");

        if (active) {
          setProducts(response.data);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
            err.message ||
            "Could not load products."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadProducts();

    return () => {
      active = false;
    };
  }, []);

  const filtered = products.filter((product) => {
    const matchesCategory =
      category === "All" || product.category === category;

    const matchesSearch =
      (product.name || "")
        .toLowerCase()
        .includes(search.trim().toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const clearFilters = () => {
    setCategory("All");
    setSearch("");
  };

  return (
    <main className="container-wide min-h-[65vh] px-5 py-14 sm:py-16 md:py-20">

      {/* PAGE INTRO */}
      <PageIntro
        eyebrow="FIND YOUR DAILY RITUAL"
        title="The coffee menu"
        text="From bold espresso to slow-steeped cold brew, there is a little something for every kind of coffee person."
      />

      {/* FILTER AND SEARCH */}
      <section className="mb-10 mt-10">

        <div className="flex flex-col gap-6">

          {/* CATEGORY FILTERS */}
          <div>
            <p className="mb-3 text-[10px] font-bold tracking-[.2em] text-gold">
              EXPLORE BY CATEGORY
            </p>

            <div className="flex flex-wrap gap-2">

              {categories.map((item) => (
                <motion.button
                  key={item}
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setCategory(item)}
                  className={`rounded-full border px-4 py-2.5 text-[11px] font-semibold tracking-wide transition-all duration-300 sm:px-5 sm:text-xs ${
                    category === item
                      ? "border-[#d8ad78] bg-[#d8ad78] text-[#21150f] shadow-lg"
                      : "border-white/10 text-[#e9ded3] hover:border-[#d8ad78] hover:text-[#d8ad78]"
                  }`}
                >
                  {item}
                </motion.button>
              ))}

            </div>
          </div>

          {/* SEARCH AND COUNT */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div className="relative w-full sm:max-w-sm">

              <Search
                size={18}
                className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-[#b99a7c]"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Find your coffee..."
                className="field w-full !pl-12 !pr-12"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#b99a7c] transition hover:text-white"
                >
                  <X size={17} />
                </button>
              )}

            </div>

            <p className="text-xs text-[#b9aaa0]">
              Showing{" "}
              <span className="font-bold text-gold">
                {filtered.length}
              </span>{" "}
              of {products.length} products
            </p>

          </div>

        </div>
      </section>

      {/* ERROR */}
      {error && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-5 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* LOADING */}
      {loading && !error && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="animate-pulse overflow-hidden rounded-2xl border border-white/10 bg-[#2a1c14]"
            >
              <div className="h-56 bg-white/5 sm:h-64" />

              <div className="space-y-4 p-5">
                <div className="h-3 w-1/3 rounded bg-white/10" />
                <div className="h-5 w-2/3 rounded bg-white/10" />
                <div className="h-4 w-full rounded bg-white/10" />
                <div className="h-11 rounded-full bg-white/10" />
              </div>
            </div>
          ))}

        </div>
      )}

      {/* PRODUCT GRID */}
      {!loading && !error && filtered.length > 0 && (
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((product, index) => (
            <Reveal key={product._id} delay={index * 0.08}>
              <ProductCard
                product={product}
                index={index}
              />
            </Reveal>
          ))}
        </motion.div>
      )}

      {/* EMPTY STATE */}
      {!loading && !error && filtered.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <Coffee size={45} className="mb-5 text-[#d8ad78]" />

          <h3 className="serif text-2xl text-[#f5eee6]">
            No coffee found
          </h3>

          <p className="muted mt-3 max-w-sm text-sm">
            We couldn't find anything matching your search.
            Try another coffee or category.
          </p>

          <button
            onClick={clearFilters}
            className="btn-gold mt-7 rounded-full px-7 py-3 text-xs font-bold"
          >
            CLEAR FILTERS
          </button>
        </motion.div>
      )}

    </main>
  );
}

// PRODUCT DETAILS

function ProductDetail() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const { addToCart, cart = [] } = useStore();
  const timeoutRef = useRef(null);

  useEffect(() => {
    let active = true;
    setError("");
    setProduct(null);
    setQuantity(1);

    api
      .get(`/products/${id}`)
      .then(({ data }) => {
        if (active) setProduct(data);
      })
      .catch(() => {
        if (active) setError("This coffee could not be found.");
      });

    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  if (error) {
    return (
      <main className="container-wide py-24 text-center">
        <p className="muted">{error}</p>
        <Link className="gold mt-4 inline-block" to="/menu">
          Back to menu
        </Link>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="container-wide py-24 text-center muted">
        Loading coffee…
      </main>
    );
  }

  const cartItem = cart.find(
    (item) => (item._id || item.id) === (product._id || product.id)
  );
  const inCartQty = cartItem?.quantity || cartItem?.qty || 0;
  const remainingStock = Math.max(0, (product.stock || 0) - inCartQty);
  const inStock = remainingStock > 0;

  const handleDecrease = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncrease = () => {
    setQuantity((prev) => Math.min(remainingStock, prev + 1));
  };

  const handleAddToCart = () => {
    if (!inStock) return;

    // যদি তোমার StoreContext শুধু addToCart(product) নেয়, তাহলে নিচের লুপটি ব্যবহার করো:
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    setAdded(true);
    setQuantity(1);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setAdded(false);
    }, 1800);
  };

  return (
    <main className="container-wide grid min-h-[65vh] items-center gap-8 py-12 md:grid-cols-2 md:gap-12 md:py-20">
      <motion.div
        initial={{ opacity: 0, x: -35 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="overflow-hidden rounded-3xl"
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-[300px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[420px] md:h-[480px]"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 35 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="py-4"
      >
        <p className="gold text-xs tracking-[.25em]">
          {(product.category || "").toUpperCase()}
        </p>

        <h1 className="serif mt-4 text-4xl leading-tight sm:text-5xl">
          {product.name}
        </h1>

        <p className="gold mt-5 text-2xl">{money(product.price)}</p>

        <p className="muted mt-6 text-sm leading-7 sm:text-base sm:leading-8">
          {product.description}
        </p>

        <p className="muted mt-4 text-sm">
          {inStock
            ? `${remainingStock} available${inCartQty > 0 ? ` (${inCartQty} in bag)` : ""}`
            : inCartQty > 0
            ? "Maximum stock already in your bag"
            : "Currently out of stock"}
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          {/* Quantity Selector */}
          <div className="inline-flex w-fit items-center rounded-full border border-[#C89D54]/40 bg-[#2A1912]/70 px-2 py-1">
            <button
              type="button"
              onClick={handleDecrease}
              disabled={!inStock || quantity <= 1}
              className="px-3 py-2 text-lg leading-none text-[#F5EFE6] transition hover:text-[#E0B973] disabled:opacity-30"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="min-w-[2.5rem] text-center text-sm font-semibold text-[#F5EFE6]">
              {inStock ? quantity : 0}
            </span>
            <button
              type="button"
              onClick={handleIncrease}
              disabled={!inStock || quantity >= remainingStock}
              className="px-3 py-2 text-lg leading-none text-[#F5EFE6] transition hover:text-[#E0B973] disabled:opacity-30"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: inStock ? 1.03 : 1 }}
            whileTap={{ scale: inStock ? 0.96 : 1 }}
            disabled={!inStock}
            onClick={handleAddToCart}
            className="btn-gold w-full rounded-full px-8 py-4 text-xs font-bold disabled:opacity-40 sm:w-auto"
          >
            {added ? "✓ ADDED TO BAG" : "ADD TO BAG"}
          </motion.button>
        </div>

        <p className="muted mt-5 text-xs">
          Freshly prepared · Crafted with care
        </p>
      </motion.div>
    </main>
  );
}


// SHOPPING CART

function Cart() {
  const {
    cart,
    cartTotal,
    updateQuantity,
    removeFromCart
  } = useStore();

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <main className="container-wide min-h-[65vh] py-10 sm:py-16 md:py-20">

      <PageIntro
        eyebrow="YOUR LITTLE COLLECTION"
        title="Shopping bag"
      />

      {cart.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="py-16 text-center"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ShoppingBag
              className="gold mx-auto"
              size={48}
              strokeWidth={1.3}
            />
          </motion.div>

          <h2 className="serif mt-6 text-2xl sm:text-3xl">
            Your bag is waiting
          </h2>

          <p className="muted mt-3 text-sm">
            Your bag is waiting for something delicious.
          </p>

          <Link
            to="/menu"
            className="btn-gold mt-7 inline-block rounded-full px-8 py-4 text-xs font-bold"
          >
            EXPLORE COFFEE
          </Link>
        </motion.div>
      ) : (
        <div className="grid items-start gap-8 lg:grid-cols-[1.5fr_.8fr] lg:gap-10">

          {/* CART ITEMS */}
          <div className="space-y-4">

            <div className="mb-5 flex items-center justify-between">
              <p className="muted text-sm">
                {totalItems} {totalItems === 1 ? "item" : "items"} in your bag
              </p>

              <Link
                to="/menu"
                className="gold text-xs tracking-wider hover:underline"
              >
                ADD MORE +
              </Link>
            </div>

            <AnimatePresence mode="popLayout">

              {cart.map((item) => (
                <motion.div
                  layout
                  key={item._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -30, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#2a1c14] p-4 sm:flex-row sm:items-center"
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-48 w-full rounded-xl object-cover sm:h-28 sm:w-28"
                  />

                  <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">

                    <div className="min-w-0">
                      <p className="serif text-xl">
                        {item.name}
                      </p>

                      <p className="gold mt-1">
                        {money(item.price)}
                      </p>

                      <p className="muted mt-2 text-xs">
                        Item total: {money(item.price * item.quantity)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end sm:gap-3">

                      <div className="flex items-center gap-3">

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.85 }}
                          onClick={() =>
                            updateQuantity(item._id, item.quantity - 1)
                          }
                          className="outline-btn rounded-full p-2"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </motion.button>

                        <motion.span
                          key={item.quantity}
                          initial={{ scale: 1.3 }}
                          animate={{ scale: 1 }}
                          className="min-w-5 text-center font-semibold"
                        >
                          {item.quantity}
                        </motion.span>

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.85 }}
                          onClick={() =>
                            updateQuantity(item._id, item.quantity + 1)
                          }
                          className="outline-btn rounded-full p-2"
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </motion.button>

                      </div>

                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.12 }}
                        whileTap={{ scale: 0.85 }}
                        onClick={() => removeFromCart(item._id)}
                        className="rounded-full p-2 text-red-300 transition hover:bg-red-500/10"
                        aria-label="Remove product"
                      >
                        <Trash2 size={17} />
                      </motion.button>

                    </div>
                  </div>
                </motion.div>
              ))}

            </AnimatePresence>

            <Link
              to="/menu"
              className="inline-block pt-4 text-xs tracking-widest text-[#d8ad78] hover:underline"
            >
              ← CONTINUE SHOPPING
            </Link>

          </div>

          {/* ORDER SUMMARY */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="h-fit rounded-2xl border border-white/10 bg-[#2a1c14] p-5 sm:p-7 lg:sticky lg:top-24"
          >

            <h2 className="serif text-2xl">
              Order summary
            </h2>

            <div className="mt-7 flex justify-between text-sm muted">
              <span>Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="mt-4 flex justify-between text-sm muted">
              <span>Subtotal</span>
              <span>{money(cartTotal)}</span>
            </div>

            <div className="mt-4 flex justify-between text-sm muted">
              <span>Delivery</span>
              <span className="gold">Free</span>
            </div>

            <div className="my-6 border-t border-white/10" />

            <div className="flex justify-between text-lg">
              <span>Total</span>

              <motion.span
                key={cartTotal}
                initial={{ scale: 1.15 }}
                animate={{ scale: 1 }}
                className="gold font-semibold"
              >
                {money(cartTotal)}
              </motion.span>
            </div>

            <Link
              to="/checkout"
              className="btn-gold mt-7 block rounded-full py-4 text-center text-xs font-bold transition hover:brightness-110"
            >
              PROCEED TO CHECKOUT
            </Link>

            <p className="muted mt-5 text-center text-xs leading-6">
              Secure ordering · Crafted with care
            </p>

          </motion.div>

        </div>
      )}

    </main>
  );
}

// LOGIN AND REGISTER



function Auth({ mode }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const { login, register } = useStore();
  const navigate = useNavigate();

  const isLogin = mode === "login";

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    if (!isLogin && form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setBusy(true);

    try {
      const loggedInUser = isLogin
        ? await login(form.email, form.password)
        : await register(form.name, form.email, form.password);

      navigate(loggedInUser?.role === "admin" ? "/admin" : "/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not connect. Is the backend running?"
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="container-wide grid min-h-[75vh] place-items-center py-10 sm:py-16">
      <motion.form
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        onSubmit={submit}
        className="w-full max-w-md rounded-3xl border border-white/10 bg-[#2a1c14] p-5 shadow-2xl shadow-black/20 sm:p-8"
      >
        {/* HEADER */}
        <div className="mb-8 text-center">
          <motion.div
            initial={{ rotate: -15, scale: 0.7 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Coffee
              className="gold mx-auto"
              size={38}
              strokeWidth={1.4}
            />
          </motion.div>

          <p className="gold mt-4 text-[10px] tracking-[.3em] sm:text-xs">
            WELCOME TO BREW & BLISS
          </p>

          <h1 className="serif mt-3 text-3xl sm:text-4xl">
            {isLogin ? "Welcome back" : "Create account"}
          </h1>

          <p className="muted mt-3 text-xs leading-6 sm:text-sm">
            {isLogin
              ? "Your favourite coffee is waiting."
              : "Join us and discover your perfect coffee."}
          </p>
        </div>

        {/* NAME */}
        {!isLogin && (
          <label className="mb-5 block text-sm">
            Full name

            <div className="relative mt-2">
              <UserRound
                size={17}
                className="muted pointer-events-none absolute left-4 top-1/2 -translate-y-1/2"
              />

              <input
                required
                autoComplete="name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="Enter your full name"
                className="field !h-12 !w-full !box-border !pl-12 !pr-4"
              />
            </div>
          </label>
        )}

        {/* EMAIL */}
        <label className="mb-5 block text-sm">
          Email

          <div className="relative mt-2">
            <Mail
              size={17}
              className="muted pointer-events-none absolute left-4 top-1/2 -translate-y-1/2"
            />

            <input
              required
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              placeholder="Enter your email"
              className="field !h-12 !w-full !box-border !pl-12 !pr-4"
            />
          </div>
        </label>

        {/* PASSWORD */}
        <label className="mb-5 block text-sm">
          Password

          <div className="relative mt-2">
            <LockKeyhole
              size={17}
              className="muted pointer-events-none absolute left-4 top-1/2 -translate-y-1/2"
            />

            <input
              required
              minLength={8}
              type={showPassword ? "text" : "password"}
              autoComplete={isLogin ? "current-password" : "new-password"}
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              placeholder="Minimum 8 characters"
              className="field !h-12 !w-full !box-border !pl-12 !pr-12"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="muted absolute right-4 top-1/2 -translate-y-1/2"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword
                ? <EyeOff size={18} />
                : <Eye size={18} />}
            </button>
          </div>
        </label>

        {/* CONFIRM PASSWORD */}
        {!isLogin && (
          <label className="mb-5 block text-sm">
            Confirm password

            <div className="relative mt-2">
              <LockKeyhole
                size={17}
                className="muted pointer-events-none absolute left-4 top-1/2 -translate-y-1/2"
              />

              <input
                required
                minLength={8}
                type={showConfirm ? "text" : "password"}
                autoComplete="new-password"
                value={form.confirmPassword}
                onChange={(e) =>
                  setForm({ ...form, confirmPassword: e.target.value })
                }
                placeholder="Re-enter your password"
                className="field !h-12 !w-full !box-border !pl-12 !pr-12"
              />

              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="muted absolute right-4 top-1/2 -translate-y-1/2"
                aria-label={showConfirm ? "Hide password" : "Show password"}
              >
                {showConfirm
                  ? <EyeOff size={18} />
                  : <Eye size={18} />}
              </button>
            </div>
          </label>
        )}

        {/* ERROR */}
        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, height: 0, y: -5 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-5 overflow-hidden rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-xs leading-5 text-red-300 sm:text-sm"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>

        {/* SUBMIT */}
        <motion.button
          whileHover={{ scale: busy ? 1 : 1.02 }}
          whileTap={{ scale: busy ? 1 : 0.97 }}
          disabled={busy}
          type="submit"
          className="btn-gold flex w-full items-center justify-center gap-2 rounded-full py-4 text-xs font-bold tracking-widest disabled:cursor-not-allowed disabled:opacity-50"
        >
          {busy
            ? "PLEASE WAIT..."
            : isLogin
              ? "SIGN IN"
              : "CREATE ACCOUNT"}
        </motion.button>

        {/* SWITCH PAGE */}
        <p className="muted mt-7 text-center text-xs sm:text-sm">
          {isLogin
            ? "New to Brew & Bliss? "
            : "Already have an account? "}

          <Link
            className="gold font-semibold transition hover:text-white"
            to={isLogin ? "/register" : "/login"}
          >
            {isLogin ? "Create an account" : "Sign in"}
          </Link>
        </p>

        {/* BACK TO MENU */}
        <div className="mt-7 border-t border-white/10 pt-5 text-center">
          <Link
            to="/menu"
            className="muted text-xs transition hover:text-[#d8ad78]"
          >
            ← Continue exploring coffee
          </Link>
        </div>
      </motion.form>
    </main>
  );
}


// CHECKOUT

function Checkout() {
  const {
    cart,
    cartTotal,
    user,
    clearCart
  } = useStore();

  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: user?.name || "",
    phone: "",
    address: "",
    city: "",
    postalCode: ""
  });

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (!cart.length) {
    return (
      <main className="container-wide py-24 text-center">
        <ShoppingBag className="gold mx-auto" size={45} />

        <h2 className="serif mt-5 text-2xl">
          Your cart is empty
        </h2>

        <p className="muted mt-3 text-sm">
          Add something delicious before checking out.
        </p>

        <Link
          className="btn-gold mt-7 inline-block rounded-full px-8 py-3 text-xs font-bold"
          to="/menu"
        >
          BROWSE COFFEE
        </Link>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="container-wide py-24 text-center">
        <LockKeyhole className="gold mx-auto" size={40} />

        <h2 className="serif mt-5 text-2xl">
          Sign in required
        </h2>

        <p className="muted mt-3 text-sm">
          Please sign in to place your order.
        </p>

        <Link
          className="btn-gold mt-7 inline-block rounded-full px-8 py-3 text-xs font-bold"
          to="/login"
        >
          SIGN IN
        </Link>
      </main>
    );
  }

  const submit = async (e) => {
    e.preventDefault();

    setError("");

    if (form.phone.trim().length < 10) {
      setError("Please enter a valid phone number.");
      return;
    }

    if (form.postalCode.trim().length < 4) {
      setError("Please enter a valid postal code.");
      return;
    }

    setBusy(true);

    try {
      await api.post("/orders", {
        items: cart.map((item) => ({
          productId: item._id,
          quantity: item.quantity
        })),
        shippingAddress: form
      });

      clearCart();
      navigate("/orders");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not place order. Please try again."
      );
    } finally {
      setBusy(false);
    }
  };

  const fields = [
    {
      key: "fullName",
      label: "Full name",
      placeholder: "Enter your full name",
      autoComplete: "name"
    },
    {
      key: "phone",
      label: "Phone number",
      placeholder: "Enter your phone number",
      type: "tel",
      autoComplete: "tel"
    },
    {
      key: "address",
      label: "Street address",
      placeholder: "House number, street and area",
      autoComplete: "street-address"
    },
    {
      key: "city",
      label: "City",
      placeholder: "Enter your city",
      autoComplete: "address-level2"
    },
    {
      key: "postalCode",
      label: "Postal code",
      placeholder: "Enter postal code",
      autoComplete: "postal-code"
    }
  ];

  return (
    <main className="container-wide min-h-[65vh] py-10 sm:py-16 md:py-20">

      <PageIntro
        eyebrow="ALMOST THERE"
        title="A few final details"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto grid max-w-5xl items-start gap-7 md:grid-cols-[1.2fr_.8fr] md:gap-8"
      >

        {/* DELIVERY FORM */}
        <form
          onSubmit={submit}
          className="space-y-5 rounded-2xl border border-white/10 bg-[#2a1c14] p-5 sm:p-7"
        >

          <div className="mb-7">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-[#d8ad78]/10 p-3">
                <MapPin className="gold" size={20} />
              </div>

              <div>
                <h2 className="serif text-2xl">
                  Delivery details
                </h2>

                <p className="muted mt-1 text-xs">
                  Where should we deliver your coffee?
                </p>
              </div>
            </div>
          </div>

          {fields.map((field) => (
            <label key={field.key} className="block text-sm">
              {field.label}

              <input
                required
                type={field.type || "text"}
                autoComplete={field.autoComplete}
                value={form[field.key]}
                onChange={(e) =>
                  setForm({
                    ...form,
                    [field.key]: e.target.value
                  })
                }
                placeholder={field.placeholder}
                className="field mt-2"
              />
            </label>
          ))}

          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300"
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          <motion.button
            whileHover={{ scale: busy ? 1 : 1.02 }}
            whileTap={{ scale: busy ? 1 : 0.97 }}
            type="submit"
            disabled={busy}
            className="btn-gold flex w-full items-center justify-center gap-2 rounded-full py-4 text-xs font-bold tracking-widest disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy ? "PLACING ORDER..." : "PLACE ORDER"}
            {!busy && <ArrowRight size={16} />}
          </motion.button>

          <p className="muted text-center text-xs leading-6">
            Demo checkout: no online payment is collected.
          </p>

        </form>

        {/* ORDER SUMMARY */}
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="h-fit rounded-2xl border border-white/10 bg-[#2a1c14] p-5 sm:p-7 md:sticky md:top-24"
        >

          <h2 className="serif text-2xl">
            Your order
          </h2>

          <p className="muted mt-2 text-xs">
            {cart.length} different {cart.length === 1 ? "product" : "products"}
          </p>

          <div className="mt-6 space-y-5">

            {cart.map((item) => (
              <div
                key={item._id}
                className="flex items-center gap-3"
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 rounded-xl object-cover"
                />

                <div className="min-w-0 flex-1">
                  <p className="serif truncate text-base">
                    {item.name}
                  </p>

                  <p className="muted mt-1 text-xs">
                    Quantity: {item.quantity}
                  </p>
                </div>

                <p className="gold shrink-0 text-sm">
                  {money(item.price * item.quantity)}
                </p>

              </div>
            ))}

          </div>

          <div className="my-6 border-t border-white/10" />

          <div className="flex justify-between text-sm muted">
            <span>Subtotal</span>
            <span>{money(cartTotal)}</span>
          </div>

          <div className="mt-4 flex justify-between text-sm muted">
            <span>Delivery</span>
            <span className="gold">Free</span>
          </div>

          <div className="my-5 border-t border-white/10" />

          <div className="flex justify-between text-lg">
            <span>Total</span>

            <motion.span
              key={cartTotal}
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              className="gold font-semibold"
            >
              {money(cartTotal)}
            </motion.span>
          </div>

          <div className="mt-6 rounded-xl border border-white/10 bg-black/10 p-4">
            <div className="flex items-center gap-2">
              <Coffee className="gold" size={18} />

              <p className="text-sm font-medium">
                Made with love
              </p>
            </div>

            <p className="muted mt-2 text-xs leading-6">
              Thank you for choosing Brew & Bliss. Every cup is crafted with care.
            </p>
          </div>

        </motion.div>

      </motion.div>
    </main>
  );
}

// CUSTOMER ORDERS
function Orders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/orders/mine")
      .then(({ data }) => setOrders(data))
      .catch((err) =>
        setError(
          err.response?.data?.message ||
          "Please sign in to view orders."
        )
      );
  }, []);

  return (
    <main className="container-wide min-h-[65vh] py-20">

      <PageIntro
        eyebrow="YOUR COFFEE JOURNEY"
        title="My orders"
      />

      {error && (
        <p className="text-center text-red-300">{error}</p>
      )}

      {orders.length === 0 && !error ? (
        <p className="muted text-center">
          No orders yet. Your next favourite cup is waiting.
        </p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order._id}
              className="rounded-2xl border border-white/10 bg-[#2a1c14] p-6"
            >
              <div className="flex flex-wrap justify-between gap-3">
                <div>
                  <p className="text-xs muted">
                    ORDER #{order._id.slice(-7).toUpperCase()}
                  </p>

                  <p className="mt-2 text-sm">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>

                <span className="h-fit rounded-full bg-[#d8ad78]/15 px-4 py-2 text-xs gold">
                  {order.status}
                </span>
              </div>

              {order.items.map((item, index) => (
                <p key={index} className="muted mt-3 text-sm">
                  {item.name} × {item.quantity}
                </p>
              ))}

              <p className="mt-4 font-semibold gold">
                Total: {money(order.total)}
              </p>
            </div>
          ))}
        </div>
      )}

    </main>
  );
}

// ADMIN DASHBOARD




function Admin() {
  const initialForm = {
    name: "",
    description: "",
    category: "Espresso",
    price: "",
    image: "",
    stock: "20",
    featured: false
  };

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(initialForm);

  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  const { user } = useStore();

  // LOAD DASHBOARD DATA
  const load = async () => {
    try {
      setError("");

      const [productResponse, orderResponse] = await Promise.all([
        api.get("/products"),
        api.get("/orders")
      ]);

      setProducts(
        Array.isArray(productResponse.data)
          ? productResponse.data
          : productResponse.data?.products || []
      );

      setOrders(
        Array.isArray(orderResponse.data)
          ? orderResponse.data
          : orderResponse.data?.orders || []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not load admin dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === "admin") {
      load();
    } else {
      setLoading(false);
    }
  }, [user]);

  // FORM CHANGE
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  // RESET FORM
  const resetForm = () => {
    setForm({ ...initialForm });
    setEditingId(null);
    setError("");
  };

  // SAVE PRODUCT
  const saveProduct = async (e) => {
    e.preventDefault();

    setError("");
    setNotice("");

    if (!form.name.trim() || !form.description.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    if (
      form.price === "" ||
      form.stock === "" ||
      !Number.isFinite(Number(form.price)) ||
      !Number.isFinite(Number(form.stock))
    ) {
      setError("Please enter valid price and stock values.");
      return;
    }

    if (Number(form.price) < 0 || Number(form.stock) < 0) {
      setError("Price and stock cannot be negative.");
      return;
    }

    setBusy(true);

    try {
      const productData = {
        ...form,
        name: form.name.trim(),
        description: form.description.trim(),
        price: Number(form.price),
        stock: Number(form.stock)
      };

      if (editingId) {
        await api.put(`/products/${editingId}`, productData);
        setNotice("Product updated successfully!");
      } else {
        await api.post("/products", productData);
        setNotice("Product added successfully!");
      }

      setForm({ ...initialForm });
      setEditingId(null);

      await load();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not save product."
      );
    } finally {
      setBusy(false);
    }
  };

  // EDIT PRODUCT
  const editProduct = (product) => {
    setEditingId(product._id);

    setForm({
      name: product.name || "",
      description: product.description || "",
      category: product.category || "Espresso",
      price: String(product.price ?? ""),
      image: product.image || "",
      stock: String(product.stock ?? 0),
      featured: Boolean(product.featured)
    });

    setError("");
    setNotice("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // DELETE PRODUCT
  const remove = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      setDeletingId(id);
      setError("");
      setNotice("");

      await api.delete(`/products/${id}`);

      if (editingId === id) {
        setForm({ ...initialForm });
        setEditingId(null);
      }

      setNotice("Product deleted successfully!");
      await load();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not delete product."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // UPDATE ORDER STATUS
  const updateStatus = async (id, status) => {
    try {
      setUpdatingOrderId(id);
      setError("");
      setNotice("");

      await api.patch(`/orders/${id}/status`, { status });

      setNotice("Order status updated!");
      await load();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not update order status."
      );
    } finally {
      setUpdatingOrderId(null);
    }
  };

  // REVENUE
  const revenue = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce(
      (sum, order) => sum + Number(order.total || 0),
      0
    );

  // ADMIN ACCESS CHECK
  if (user?.role !== "admin") {
    return (
      <main className="container-wide py-24 text-center">
        <LockKeyhole className="gold mx-auto" size={45} />

        <h1 className="serif mt-5 text-3xl sm:text-4xl">
          Admin access required
        </h1>

        <p className="muted mt-4 text-sm">
          Please sign in using your admin account.
        </p>

        <Link
          to="/login"
          className="gold mt-6 inline-block hover:underline"
        >
          Sign in as admin
        </Link>
      </main>
    );
  }

  // LOADING
  if (loading) {
    return (
      <main className="container-wide py-24 text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "linear"
          }}
          className="mx-auto w-fit"
        >
          <Coffee className="gold" size={35} />
        </motion.div>

        <p className="muted mt-5 text-sm">
          Loading dashboard...
        </p>
      </main>
    );
  }

  return (
    <main className="container-wide min-h-[70vh] py-10 sm:py-16">

      <PageIntro
        eyebrow="BREW & BLISS CONTROL ROOM"
        title="Admin dashboard"
        text="Manage products, edit coffee details and track customer orders."
      />

      {/* DASHBOARD STATISTICS */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          {
            label: "TOTAL PRODUCTS",
            value: products.length,
            icon: Coffee
          },
          {
            label: "TOTAL ORDERS",
            value: orders.length,
            icon: ShoppingBag
          },
          {
            label: "TOTAL REVENUE",
            value: money(revenue),
            icon: TrendingUp
          }
        ].map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl border border-white/10 p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="muted text-xs tracking-widest">
                  {stat.label}
                </p>

                <Icon className="gold shrink-0" size={21} />
              </div>

              <p className="serif gold mt-4 text-2xl sm:text-3xl">
                {stat.value}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* NOTIFICATIONS */}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mb-4 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300"
          >
            {error}
          </motion.p>
        )}

        {notice && (
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mb-4 rounded-xl border border-green-500/20 bg-green-500/10 p-4 text-sm text-green-300"
          >
            {notice}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="grid items-start gap-8 lg:grid-cols-[.85fr_1.15fr]">

        {/* ADD / EDIT PRODUCT */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={saveProduct}
          className="h-fit min-w-0 space-y-4 rounded-2xl border border-white/10 bg-[#2a1c14] p-5 sm:p-7"
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="serif text-2xl">
              {editingId ? "Edit product" : "Add a product"}
            </h2>

            {editingId && (
              <span className="shrink-0 rounded-full border border-[#d8ad78]/40 bg-[#d8ad78]/10 px-3 py-1 text-xs text-[#d8ad78]">
                Editing
              </span>
            )}
          </div>

          {/* PRODUCT NAME */}
          <input
            required
            name="name"
            placeholder="Product name"
            value={form.name}
            onChange={handleChange}
            className="field w-full"
          />

          {/* DESCRIPTION */}
          <textarea
            required
            name="description"
            placeholder="Product description"
            value={form.description}
            onChange={handleChange}
            className="field min-h-28 w-full resize-y py-3"
          />

          {/* CATEGORY */}
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="field w-full"
          >
            {categories
              .filter((item) => item !== "All")
              .map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
          </select>

          {/* PRICE */}
          <input
            required
            type="number"
            min="0"
            step="0.01"
            name="price"
            placeholder="Price (₹)"
            value={form.price}
            onChange={handleChange}
            className="field w-full"
          />

          {/* IMAGE URL */}
          <input
            required
            type="url"
            name="image"
            placeholder="Image URL (https://...)"
            value={form.image}
            onChange={handleChange}
            className="field w-full"
          />

          {/* STOCK */}
          <input
            required
            type="number"
            min="0"
            step="1"
            name="stock"
            placeholder="Stock quantity"
            value={form.stock}
            onChange={handleChange}
            className="field w-full"
          />

          {/* FEATURED */}
          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 p-4 text-sm transition hover:border-[#d8ad78]/40">
            <input
              type="checkbox"
              name="featured"
              checked={form.featured}
              onChange={handleChange}
              className="h-4 w-4 accent-[#d8ad78]"
            />

            <span>Featured product</span>
          </label>

          {/* SUBMIT */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={busy}
            className="btn-gold w-full rounded-full py-4 text-xs font-bold tracking-widest disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy
              ? "PLEASE WAIT..."
              : editingId
                ? "UPDATE PRODUCT"
                : "ADD PRODUCT"}
          </motion.button>

          {/* CANCEL EDIT */}
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              disabled={busy}
              className="outline-btn w-full rounded-full py-3 text-xs disabled:opacity-50"
            >
              CANCEL EDIT
            </button>
          )}
        </motion.form>

        {/* RIGHT SIDE MANAGEMENT */}
        <div className="min-w-0 space-y-10">

          {/* PRODUCT MANAGEMENT */}
          <section>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="serif text-2xl">
                Manage products
              </h2>

              <span className="muted text-xs">
                {products.length} products
              </span>
            </div>

            <div className="space-y-3">
              {products.map((product, index) => (
                <motion.div
                  key={product._id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: Math.min(index * 0.04, 0.3)
                  }}
                  className="flex min-w-0 flex-col gap-4 rounded-xl border border-white/10 bg-[#2a1c14] p-4 sm:flex-row sm:items-center"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.visibility = "hidden";
                    }}
                    className="h-40 w-full rounded-xl bg-[#17120f] object-cover sm:h-20 sm:w-20"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="break-words text-sm font-semibold">
                      {product.name}
                    </p>

                    <p className="gold mt-1 text-sm">
                      {money(product.price)}
                    </p>

                    <p className="muted mt-1 text-xs">
                      {product.category} · Stock: {product.stock}
                    </p>

                    {product.featured && (
                      <span className="mt-2 inline-block text-[10px] tracking-widest text-[#d8ad78]">
                        FEATURED
                      </span>
                    )}
                  </div>

                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() => editProduct(product)}
                      className="flex-1 rounded-full border border-[#d8ad78]/40 px-4 py-2 text-xs text-[#d8ad78] transition hover:bg-[#d8ad78] hover:text-[#21150f] sm:flex-none"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => remove(product._id)}
                      disabled={deletingId === product._id}
                      className="flex-1 rounded-full border border-red-400/30 px-4 py-2 text-xs text-red-300 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
                    >
                      {deletingId === product._id
                        ? "Deleting..."
                        : "Delete"}
                    </button>
                  </div>
                </motion.div>
              ))}

              {products.length === 0 && (
                <p className="muted rounded-xl border border-white/10 py-8 text-center text-sm">
                  No products available.
                </p>
              )}
            </div>
          </section>

          {/* CUSTOMER ORDERS */}
          <section>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="serif text-2xl">
                Customer orders
              </h2>

              <span className="muted text-xs">
                {orders.length} orders
              </span>
            </div>

            <div className="space-y-4">
              {orders.map((order, index) => (
                <motion.div
                  key={order._id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: Math.min(index * 0.04, 0.3)
                  }}
                  className="min-w-0 rounded-2xl border border-white/10 bg-[#2a1c14] p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">
                        {order.user?.name || "Customer"}
                      </p>

                      <p className="muted mt-1 break-all text-xs">
                        {order.user?.email || ""}
                      </p>

                      <p className="muted mt-2 text-xs">
                        Order #{String(order._id).slice(-7).toUpperCase()}
                      </p>
                    </div>

                    <p className="gold shrink-0 font-semibold">
                      {money(order.total)}
                    </p>
                  </div>

                  <div className="my-4 border-t border-white/10" />

                  <p className="muted break-words text-xs leading-6">
                    {order.items?.map((item, itemIndex) => (
                      <span key={itemIndex}>
                        {item.name} × {item.quantity}
                        {itemIndex < order.items.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </p>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <span className="muted text-xs">
                      Update order status
                    </span>

                    <select
                      value={order.status}
                      disabled={updatingOrderId === order._id}
                      onChange={(e) =>
                        updateStatus(order._id, e.target.value)
                      }
                      className="field w-full py-3 text-xs disabled:opacity-50 sm:max-w-48"
                    >
                      {orderStatuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>

                  {updatingOrderId === order._id && (
                    <p className="muted mt-2 text-xs">
                      Updating order...
                    </p>
                  )}
                </motion.div>
              ))}

              {orders.length === 0 && (
                <p className="muted rounded-xl border border-white/10 py-8 text-center text-sm">
                  No customer orders yet.
                </p>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}


// =====================================================
// 404 PAGE

function NotFound() {
  return (
    <main className="container-wide grid min-h-[65vh] place-items-center py-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Coffee className="gold mx-auto" size={45} />

        <h1 className="serif mt-6 text-4xl sm:text-5xl">
          Lost in the aroma?
        </h1>

        <p className="muted mt-4 text-sm">
          This page doesn't exist.
        </p>

        <Link
          to="/"
          className="btn-gold mt-7 inline-block rounded-full px-8 py-4 text-xs font-bold"
        >
          BACK HOME
        </Link>
      </motion.div>
    </main>
  );
}


// MAIN APP

export default function App() {
  return (
    <>
      <Navbar />

      <AnimatePresence mode="wait">
        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/menu"
            element={<Menu />}
          />

          <Route
            path="/product/:id"
            element={<ProductDetail />}
          />

          <Route
            path="/cart"
            element={<Cart />}
          />

          <Route
            path="/checkout"
            element={<Checkout />}
          />

          <Route
            path="/login"
            element={<Auth mode="login" />}
          />

          <Route
            path="/register"
            element={<Auth mode="register" />}
          />

          <Route
            path="/orders"
            element={<Orders />}
          />

          <Route
            path="/admin"
            element={<Admin />}
          />

          <Route
            path="*"
            element={<NotFound />}
          />

        </Routes>
      </AnimatePresence>

      <Footer />
    </>
  );
}
