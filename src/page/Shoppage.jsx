import { useContext, useState, useMemo, useEffect } from "react";
import { ProductContext } from "../context/ProductContext";
import ProductCart from "../component/product/ProductCart";
import { motion, AnimatePresence } from "framer-motion";

export default function Shoppage() {
  const {
    categories,
    activeCategory,
    setActiveCategory,
    query,
    setQuery,
    filteredProducts = [],
  } = useContext(ProductContext);

  const [sortBy, setSortBy] = useState("default");
  const [gridCols, setGridCols] = useState(4);

  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 45, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatLabel = (category) => {
    const rawLabel = typeof category === "object" ? category?.label : category;
    if (typeof rawLabel === "string" && rawLabel.toUpperCase() === "ADAULT") {
      return "Adult";
    }
    return rawLabel || "";
  };

  const defaultCategory = categories[0]?.id ?? categories[0] ?? "all";
  const isCategoryFiltered =
    activeCategory && activeCategory !== defaultCategory && activeCategory !== "all";
  const isSearchFiltered = query && query.trim() !== "";
  const hasActiveFilters = isCategoryFiltered || isSearchFiltered;

  const activeCatObject = categories.find(
    (c) => (typeof c === "object" ? c.id : c) === activeCategory
  );
  const activeCategoryLabel = formatLabel(activeCatObject ?? activeCategory);

  const sortedProducts = useMemo(() => {
    if (!Array.isArray(filteredProducts)) return [];
    const products = [...filteredProducts];

    switch (sortBy) {
      case "price-low":
        return products.sort((a, b) => (a.price || 0) - (b.price || 0));
      case "price-high":
        return products.sort((a, b) => (b.price || 0) - (a.price || 0));
      case "name-asc":
        return products.sort((a, b) =>
          (a.title || a.name || "").localeCompare(b.title || b.name || "")
        );
      case "name-desc":
        return products.sort((a, b) =>
          (b.title || b.name || "").localeCompare(a.title || a.name || "")
        );
      default:
        return products;
    }
  }, [filteredProducts, sortBy]);

  const handleClearAll = () => {
    setQuery("");
    setActiveCategory(defaultCategory);
    setSortBy("default");
  };

  // Grid container animation config
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
      },
    },
  };

  // Individual card animation config
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20,
      },
    },
    exit: { opacity: 0, scale: 0.9, transition: { duration: 0.15 } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/40 via-slate-50 to-gray-100/60 pb-16 antialiased">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* ================= REDESIGNED BANNER WITH ENTRANCE ANIMATION ================= */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-950 via-amber-900 to-stone-900 text-white shadow-2xl border border-amber-700/20"
        >
          {/* Animated Background Glowing Orbs */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.35, 0.2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 rounded-full bg-amber-500/20 blur-3xl pointer-events-none"
          />
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.25, 0.1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-0 left-1/3 -mb-10 w-72 h-72 rounded-full bg-amber-400/10 blur-3xl pointer-events-none"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px]" />

          <div className="relative z-10 px-6 py-10 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                Limited Time Offer
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                ការបញ្ចុះតម្លៃពិសេស <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400">
                  Up to 40% Off
                </span>
              </h2>

              <p className="text-amber-100/80 text-sm sm:text-base leading-relaxed font-normal">
                Discover exceptional deals on our top-rated collections. Upgrade your daily style with limited discount offers.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleClearAll}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-amber-950 text-xs sm:text-sm font-extrabold rounded-xl transition duration-200 shadow-lg hover:shadow-amber-400/20"
                >
                  Shop All Deals
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </motion.button>
              </div>
            </div>

            {/* Countdown Clock Widget Feature */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl flex flex-col items-center justify-center space-y-3 shrink-0">
              <span className="text-xs uppercase tracking-widest text-amber-200/80 font-bold">Offer Ends In</span>
              <div className="flex items-center gap-3 text-center">
                <div className="bg-amber-950/80 border border-amber-500/30 px-3.5 py-2 rounded-xl">
                  <span className="text-xl sm:text-2xl font-black text-amber-300">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <p className="text-[10px] text-amber-200/60 uppercase font-semibold">Hours</p>
                </div>
                <span className="text-xl font-bold text-amber-400">:</span>
                <div className="bg-amber-950/80 border border-amber-500/30 px-3.5 py-2 rounded-xl">
                  <span className="text-xl sm:text-2xl font-black text-amber-300">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <p className="text-[10px] text-amber-200/60 uppercase font-semibold">Mins</p>
                </div>
                <span className="text-xl font-bold text-amber-400">:</span>
                <div className="bg-amber-950/80 border border-amber-500/30 px-3.5 py-2 rounded-xl">
                  <span className="text-xl sm:text-2xl font-black text-amber-300">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <p className="text-[10px] text-amber-200/60 uppercase font-semibold">Secs</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ================= CONTROLS & FILTERS ================= */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200/80 pb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                ទំនិញ
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Explore our curated catalogue of premium products
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
              <div className="relative w-full sm:w-72">
                <svg
                  className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search products..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full pl-10 pr-8 py-2.5 text-xs sm:text-sm bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-700/20 focus:border-amber-800 transition shadow-sm text-gray-800 placeholder-gray-400"
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs font-bold"
                  >
                    ✕
                  </button>
                )}
              </div>

              <div className="relative w-full sm:w-48">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full appearance-none px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-700/20 focus:border-amber-800 transition shadow-sm text-gray-700 font-medium pr-8 cursor-pointer"
                >
                  <option value="default">Sort by: Default</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                  <option value="name-desc">Name: Z to A</option>
                </select>
                <svg
                  className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>

              <div className="hidden sm:flex items-center bg-white border border-gray-200 rounded-xl p-1 shadow-sm">
                <button
                  onClick={() => setGridCols(4)}
                  title="Grid View (4 columns)"
                  className={`p-1.5 rounded-lg transition ${
                    gridCols === 4 ? "bg-amber-900 text-white" : "text-gray-400 hover:text-gray-700"
                  }`}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 002-2h2a2 2 0 002 2v2a2 2 0 00-2 2h-2a2 2 0 00-2-2V5zM11 13a2 2 0 002-2h2a2 2 0 002 2v2a2 2 0 00-2 2h-2a2 2 0 00-2-2v-2z" />
                  </svg>
                </button>
                <button
                  onClick={() => setGridCols(2)}
                  title="Large View (2 columns)"
                  className={`p-1.5 rounded-lg transition ${
                    gridCols === 2 ? "bg-amber-900 text-white" : "text-gray-400 hover:text-gray-700"
                  }`}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 5a2 2 0 012-2h10a2 2 0 012 2v3a2 2 0 01-2 2H5a2 2 0 01-2-2V5zM3 12a2 2 0 012-2h10a2 2 0 012 2v3a2 2 0 01-2 2H5a2 2 0 01-2-2v-3z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Categories Pill Bar with Button Tap Animations */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => {
              const catId = typeof category === "object" ? category.id : category;
              const isActive = activeCategory === catId;

              return (
                <motion.button
                  key={catId}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveCategory(catId)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-amber-900 text-white shadow-md shadow-amber-900/20 scale-[1.02]"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-amber-800/40 hover:text-amber-800 hover:bg-amber-50/50"
                  }`}
                >
                  {formatLabel(category)}
                </motion.button>
              );
            })}
          </div>

          {/* Active Filter Chips */}
          <AnimatePresence>
            {hasActiveFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="flex flex-wrap items-center gap-2 pt-2 bg-amber-50/50 p-3 rounded-xl border border-amber-200/50">
                  <span className="text-xs text-amber-900 font-semibold uppercase tracking-wider">
                    Active Filters:
                  </span>

                  {isCategoryFiltered && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs bg-white text-amber-900 border border-amber-200 font-medium shadow-sm">
                      Category: <strong className="font-semibold">{activeCategoryLabel}</strong>
                      <button
                        onClick={() => setActiveCategory(defaultCategory)}
                        className="text-amber-700 hover:text-amber-950 ml-1 font-extrabold hover:bg-amber-100 rounded-full w-4 h-4 inline-flex items-center justify-center transition"
                      >
                        ×
                      </button>
                    </span>
                  )}

                  {isSearchFiltered && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs bg-white text-amber-900 border border-amber-200 font-medium shadow-sm">
                      Search: <strong className="font-semibold">"{query}"</strong>
                      <button
                        onClick={() => setQuery("")}
                        className="text-amber-700 hover:text-amber-950 ml-1 font-extrabold hover:bg-amber-100 rounded-full w-4 h-4 inline-flex items-center justify-center transition"
                      >
                        ×
                      </button>
                    </span>
                  )}

                  <button
                    onClick={handleClearAll}
                    className="text-xs font-semibold text-amber-900 hover:text-amber-950 hover:underline ml-auto"
                  >
                    Reset All
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Results Count Header */}
          <div className="flex items-center justify-between text-xs sm:text-sm text-gray-500 font-medium pt-2">
            <span>
              Showing <strong className="text-gray-900 font-bold">{sortedProducts.length}</strong> product{sortedProducts.length === 1 ? "" : "s"}
            </span>
          </div>

          {/* Product Grid / Empty State with Stagger & Fade Animations */}
          <AnimatePresence mode="wait">
            {sortedProducts.length === 0 ? (
              <motion.div
                key="empty-state"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="rounded-3xl border-2 border-dashed border-gray-200 bg-white py-20 text-center shadow-sm space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-800 flex items-center justify-center mx-auto shadow-inner">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <div className="space-y-1">
                  <p className="text-gray-900 font-bold text-lg">No products found</p>
                  <p className="text-xs sm:text-sm text-gray-500 max-w-sm mx-auto">
                    We couldn't find any items matching your filters or search keywords.
                  </p>
                </div>
                {hasActiveFilters && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleClearAll}
                    className="inline-flex items-center gap-2 mt-2 px-5 py-2.5 bg-amber-900 text-white text-xs font-bold rounded-xl hover:bg-amber-950 transition shadow-md"
                  >
                    Clear All Filters
                  </motion.button>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="product-grid"
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className={`grid gap-6 ${
                  gridCols === 2
                    ? "grid-cols-1 sm:grid-cols-2"
                    : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                }`}
              >
                {sortedProducts.map((product) => (
                  <motion.div
                    key={product.id || product._id}
                    variants={cardVariants}
                    layout
                  >
                    <ProductCart product={product} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}