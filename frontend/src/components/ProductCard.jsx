import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col h-full"
    >
      <Link to={`/product/${product._id}`} className="block relative overflow-hidden aspect-square bg-slate-50">
        <img 
          src={product.image.startsWith('http') ? product.image : `http://localhost:5000${product.image}`} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
        />
        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1 text-xs font-semibold rounded-full text-slate-800 shadow-sm">
          {product.category}
        </div>
      </Link>
      
      <div className="p-5 flex flex-col flex-grow">
        <Link to={`/product/${product._id}`}>
          <h3 className="text-lg font-semibold text-slate-900 group-hover:text-primary transition-colors line-clamp-1 mb-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-xl font-bold text-slate-900 mt-auto pt-2">
          ₹{product.price.toLocaleString('en-IN')}
        </p>
        <Link 
          to={`/product/${product._id}`}
          className="mt-4 w-full block text-center bg-slate-50 hover:bg-primary hover:text-white text-slate-800 font-medium py-2.5 rounded-xl transition-colors duration-300 border border-slate-200 hover:border-transparent"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
};

export default ProductCard;
