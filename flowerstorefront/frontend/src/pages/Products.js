import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineSearch, HiOutlineAdjustments } from 'react-icons/hi';
import { productAPI } from '../api';
import ProductCard from '../components/product/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || '');

  const categories = ['All', 'Roses', 'Tulips', 'Lilies', 'Sunflowers', 'Orchids', 'Mixed Bouquets'];

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      let data;
      const search = searchParams.get('search');
      const category = searchParams.get('category');

      if (search) {
        const res = await productAPI.search(search, page, 12);
        data = res.data;
      } else if (category && category !== 'All') {
        const res = await productAPI.getByCategory(category, page, 12);
        data = res.data;
      } else {
        const res = await productAPI.getAll(page, 12);
        data = res.data;
      }
      setProducts(data.content || []);
      setTotalPages(data.totalPages || 0);
    } catch {
    } finally {
      setLoading(false);
    }
  }, [page, searchParams]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(0);
    if (searchQuery.trim()) {
      setSearchParams({ search: searchQuery.trim() });
      setActiveCategory('');
    } else {
      setSearchParams({});
    }
  };

  const handleCategory = (cat) => {
    setPage(0);
    setSearchQuery('');
    if (cat === 'All') {
      setSearchParams({});
      setActiveCategory('');
    } else {
      setSearchParams({ category: cat });
      setActiveCategory(cat);
    }
  };

  return (
    <div className="page-container">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h1 className="section-title">
          Our <span className="gradient-text">Collection</span>
        </h1>
        <p className="text-gray-600 max-w-xl mx-auto">
          Browse through our exquisite selection of fresh flowers and beautiful arrangements
        </p>
      </motion.div>

      {/* Search Bar */}
      <motion.form
        onSubmit={handleSearch}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="max-w-2xl mx-auto mb-8"
      >
        <div className="relative">
          <HiOutlineSearch className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for flowers..."
            className="w-full pl-14 pr-28 py-4 bg-white border-2 border-gray-200 rounded-2xl text-gray-700
              focus:border-rose-500 focus:ring-4 focus:ring-rose-100 transition-all duration-300 outline-none
              shadow-lg text-base"
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-rose-500 to-pink-500 text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:shadow-lg transition-all"
          >
            Search
          </button>
        </div>
      </motion.form>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap justify-center gap-3 mb-10"
      >
        {categories.map((cat) => {
          const isActive = (cat === 'All' && !activeCategory) || cat === activeCategory;
          return (
            <button
              key={cat}
              onClick={() => handleCategory(cat)}
              className={`px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-600 hover:bg-rose-50 hover:text-rose-600 shadow-md'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </motion.div>

      {/* Results */}
      {loading ? (
        <LoadingSpinner text="Loading flowers..." />
      ) : products.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <div className="text-6xl mb-4">🌺</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No flowers found</h3>
          <p className="text-gray-500">Try a different search or browse categories</p>
        </motion.div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-12">
              <button
                onClick={() => setPage(Math.max(0, page - 1))}
                disabled={page === 0}
                className="px-4 py-2 rounded-xl bg-white shadow-md text-gray-600 disabled:opacity-40 hover:bg-rose-50 transition-all font-medium text-sm"
              >
                Previous
              </button>
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                const pageNum = page < 3 ? i : page - 2 + i;
                if (pageNum >= totalPages) return null;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setPage(pageNum)}
                    className={`w-10 h-10 rounded-xl font-semibold text-sm transition-all ${
                      page === pageNum
                        ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg'
                        : 'bg-white text-gray-600 shadow-md hover:bg-rose-50'
                    }`}
                  >
                    {pageNum + 1}
                  </button>
                );
              })}
              <button
                onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
                disabled={page >= totalPages - 1}
                className="px-4 py-2 rounded-xl bg-white shadow-md text-gray-600 disabled:opacity-40 hover:bg-rose-50 transition-all font-medium text-sm"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Products;
