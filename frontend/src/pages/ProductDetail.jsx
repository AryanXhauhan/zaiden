import { useEffect, useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching product', error);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, qty);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center md:py-32 py-20 px-4">
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Product Not Found</h2>
        <p className="text-slate-500 mt-2">The drop you're looking for doesn't exist.</p>
        <Link to="/shop" className="text-white bg-slate-900 hover:bg-primary transition-colors mt-8 inline-flex items-center px-6 py-3 rounded-full font-medium">
          <ArrowLeft className="mr-2 h-4 w-4" /> Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
      <Link to="/shop" className="inline-flex items-center text-slate-500 hover:text-primary mb-8 transition-colors font-medium">
        <ArrowLeft className="h-4 w-4 mr-2" /> Back to Shop
      </Link>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-8 lg:gap-12">
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-50 aspect-square flex items-center justify-center p-8 md:p-12 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-200/50 to-transparent mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <img 
              src={product.image.startsWith('http') ? product.image : `http://localhost:5000${product.image}`} 
              alt={product.name} 
              className="max-h-full object-contain mix-blend-multiply drop-shadow-2xl transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>

          {/* Details */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 md:p-12 flex flex-col justify-center"
          >
            <div className="mb-3 uppercase tracking-wider text-xs font-bold text-emerald-600 bg-emerald-50 inline-block px-3 py-1 rounded-full w-max shadow-sm border border-emerald-100">
              {product.category}
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 leading-tight">
              {product.name}
            </h1>
            <p className="text-3xl font-black text-slate-900 mb-8 pb-8 border-b border-slate-100">
              ₹{product.price.toLocaleString('en-IN')}
            </p>
            
            <p className="text-slate-600 mb-10 leading-relaxed text-lg whitespace-pre-line">
              {product.description}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mb-10 border-t border-slate-100 pt-8">
              <div className="flex items-center border border-slate-200 rounded-2xl bg-white w-full sm:w-auto h-14 shadow-sm">
                <button 
                  onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
                  className="px-5 h-full text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors text-xl font-medium rounded-l-2xl"
                >
                  -
                </button>
                <span className="px-6 h-full flex items-center border-x border-slate-200 font-bold text-slate-900 min-w-[3.5rem] justify-center text-lg">
                  {qty}
                </span>
                <button 
                  onClick={() => setQty(qty + 1)}
                  className="px-5 h-full text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors text-xl font-medium rounded-r-2xl"
                >
                  +
                </button>
              </div>
              
              <button 
                onClick={handleAddToCart}
                className="flex-1 w-full bg-slate-900 hover:bg-primary text-white font-medium px-8 h-14 rounded-2xl shadow-lg hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 flex items-center justify-center transform hover:-translate-y-1"
                disabled={product.stock === 0}
              >
                <ShoppingBag className="mr-3 h-5 w-5" />
                {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col items-center justify-center p-5 bg-slate-50 rounded-2xl text-center border border-slate-100 hover:bg-slate-100 transition-colors">
                <ShieldCheck className="h-7 w-7 text-emerald-500 mb-3" />
                <span className="text-sm font-semibold text-slate-700">1 Year Warranty</span>
              </div>
              <div className="flex flex-col items-center justify-center p-5 bg-slate-50 rounded-2xl text-center border border-slate-100 hover:bg-slate-100 transition-colors">
                <Truck className="h-7 w-7 text-blue-500 mb-3" />
                <span className="text-sm font-semibold text-slate-700">Free Express Shipping</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
