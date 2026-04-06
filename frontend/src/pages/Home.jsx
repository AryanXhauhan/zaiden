import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { ArrowRight, ShoppingBag, Truck, ShieldCheck } from 'lucide-react';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setFeaturedProducts(data.slice(0, 8));
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products', error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative bg-slate-900 border-b border-emerald-900/30 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 to-slate-900/80 z-0"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative z-10 flex flex-col items-center text-center">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6"
          >
            Elevate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Lifestyle</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed"
          >
            Discover our curated collection of premium merchandise, exquisite perfumes, and modern apparel. Designed for the bold.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link to="/shop" className="inline-flex items-center px-8 py-3.5 border border-transparent text-base font-medium rounded-full shadow-lg text-slate-900 bg-emerald-400 hover:bg-emerald-300 transition-all hover:scale-105 duration-300">
              Shop Now <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-100">
            <div className="p-4 flex flex-col items-center">
              <div className="bg-emerald-100 p-3.5 rounded-2xl mb-5 text-emerald-600 shadow-sm">
                <Truck className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Fast Delivery</h3>
              <p className="text-slate-500 text-sm leading-relaxed">Nationwide rapid shipping right to your doorstep.</p>
            </div>
            <div className="p-4 flex flex-col items-center pt-8 md:pt-4">
              <div className="bg-blue-100 p-3.5 rounded-2xl mb-5 text-blue-600 shadow-sm">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Secure Payments</h3>
              <p className="text-slate-500 text-sm leading-relaxed">100% secure checkout powered by cutting-edge encryption.</p>
            </div>
            <div className="p-4 flex flex-col items-center pt-8 md:pt-4">
              <div className="bg-purple-100 p-3.5 rounded-2xl mb-5 text-purple-600 shadow-sm">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Premium Quality</h3>
              <p className="text-slate-500 text-sm leading-relaxed">Carefully curated products and apparel from top-tier brands.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Featured Drops</h2>
              <p className="text-slate-500 mt-2">Our most popular items this season.</p>
            </div>
            <Link to="/shop" className="text-primary hover:text-emerald-700 font-medium flex items-center transition-colors">
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
